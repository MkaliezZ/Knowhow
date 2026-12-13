"""Run one Windows smoke-test Edge instance inside a kill-on-close Job Object."""

import argparse
import ctypes as ct
import json
import os
import re
import shutil
import stat
import subprocess
import sys
import tempfile
import threading
import time
from ctypes import wintypes as win
from pathlib import Path


OWNER = ".knowhow-edge-owner"
EDGE = Path(r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe")
PROFILE_NAME = re.compile(r"edge-[A-Za-z0-9_-]+\Z")
PROFILE_CLEANUP_SECONDS = 45


class StartupInfo(ct.Structure):
    _fields_ = [
        ("cb", win.DWORD),
        ("strings", win.LPWSTR * 3),
        ("dimensions", win.DWORD * 8),
        ("show", win.WORD),
        ("reserved_size", win.WORD),
        ("reserved", ct.c_void_p),
        ("stdio", win.HANDLE * 3),
    ]


class ProcessInfo(ct.Structure):
    _fields_ = [
        ("process", win.HANDLE), ("thread", win.HANDLE),
        ("pid", win.DWORD), ("tid", win.DWORD),
    ]


class JobLimits(ct.Structure):
    _fields_ = [
        ("times", ct.c_int64 * 2), ("flags", win.DWORD),
        ("working_sets", ct.c_size_t * 2), ("process_limit", win.DWORD),
        ("affinity", ct.c_size_t), ("priority", win.DWORD), ("scheduling", win.DWORD),
        ("io", ct.c_uint64 * 6), ("memory", ct.c_size_t * 4),
    ]


class JobAccounting(ct.Structure):
    _fields_ = [
        ("times", ct.c_int64 * 4), ("page_faults", win.DWORD),
        ("processes", win.DWORD), ("active", win.DWORD), ("terminated", win.DWORD),
    ]


def kernel_function(kernel, name, result, *args):
    fn = getattr(kernel, name)
    fn.restype = result
    fn.argtypes = args
    return fn


def require(result):
    if not result:
        raise ct.WinError(ct.get_last_error())
    return result


class EdgeJob:
    def __init__(self):
        kernel = ct.WinDLL("kernel32", use_last_error=True)
        def f(name, result, *args):
            return kernel_function(kernel, name, result, *args)

        self.close_handle = f("CloseHandle", win.BOOL, win.HANDLE)
        self.terminate = f("TerminateJobObject", win.BOOL, win.HANDLE, win.UINT)
        self.query = f("QueryInformationJobObject", win.BOOL, win.HANDLE, ct.c_int,
                       ct.c_void_p, win.DWORD, ct.c_void_p)
        self.create = f("CreateProcessW", win.BOOL, win.LPCWSTR, win.LPWSTR,
                        ct.c_void_p, ct.c_void_p, win.BOOL, win.DWORD, ct.c_void_p,
                        win.LPCWSTR, ct.POINTER(StartupInfo), ct.POINTER(ProcessInfo))
        self.assign = f("AssignProcessToJobObject", win.BOOL, win.HANDLE, win.HANDLE)
        self.resume = f("ResumeThread", win.DWORD, win.HANDLE)
        self.kill_process = f("TerminateProcess", win.BOOL, win.HANDLE, win.UINT)
        create_job = f("CreateJobObjectW", win.HANDLE, ct.c_void_p, win.LPCWSTR)
        set_job = f("SetInformationJobObject", win.BOOL, win.HANDLE, ct.c_int,
                    ct.c_void_p, win.DWORD)
        self.handle = require(create_job(None, None))
        try:
            limits = JobLimits()
            limits.flags = 0x2000  # JOB_OBJECT_LIMIT_KILL_ON_JOB_CLOSE
            require(set_job(self.handle, 9, ct.byref(limits), ct.sizeof(limits)))
        except BaseException:
            self.close_handle(self.handle)
            raise

    def start(self, edge, arguments):
        start = StartupInfo()
        start.cb = ct.sizeof(start)
        child = ProcessInfo()
        command = ct.create_unicode_buffer(subprocess.list2cmdline([str(edge), *arguments]))
        # Assign the suspended process before Edge can launch any subprocess.
        require(self.create(str(edge), command, None, None, False, 0x08000004,
                            None, None, ct.byref(start), ct.byref(child)))
        try:
            require(self.assign(self.handle, child.process))
            require(self.resume(child.thread) != 0xFFFFFFFF)
        except BaseException:
            self.kill_process(child.process, 1)
            raise
        finally:
            self.close_handle(child.thread)
            self.close_handle(child.process)
        return child.pid

    def close(self):
        try:
            require(self.terminate(self.handle, 0))
            accounting = JobAccounting()
            deadline = time.monotonic() + 5
            while time.monotonic() < deadline:
                require(self.query(self.handle, 1, ct.byref(accounting), ct.sizeof(accounting), None))
                if accounting.active == 0:
                    return
                time.sleep(0.05)
            raise RuntimeError("Edge descendants did not exit in five seconds")
        finally:
            self.close_handle(self.handle)


def is_reparse(path):
    return bool(path.lstat().st_file_attributes & stat.FILE_ATTRIBUTE_REPARSE_POINT)


def process_exists(pid):
    kernel = ct.WinDLL("kernel32", use_last_error=True)
    opened = kernel_function(kernel, "OpenProcess", win.HANDLE, win.DWORD, win.BOOL, win.DWORD)
    closed = kernel_function(kernel, "CloseHandle", win.BOOL, win.HANDLE)
    handle = opened(0x1000, False, pid)
    if handle:
        closed(handle)
        return True
    return ct.get_last_error() != 87  # Inaccessible is conservatively treated as live.


def wait_for_runner(pid, timeout):
    kernel = ct.WinDLL("kernel32", use_last_error=True)
    open_process = kernel_function(kernel, "OpenProcess", win.HANDLE, win.DWORD, win.BOOL, win.DWORD)
    close_handle = kernel_function(kernel, "CloseHandle", win.BOOL, win.HANDLE)
    wait = kernel_function(kernel, "WaitForSingleObject", win.DWORD, win.HANDLE, win.DWORD)
    runner = open_process(0x100000, False, pid)  # SYNCHRONIZE
    if not runner and ct.get_last_error() == 87:
        return True
    require(runner)
    try:
        closed = threading.Event()

        def wait_for_pipe():
            os.read(sys.stdin.fileno(), 1)
            closed.set()

        threading.Thread(target=wait_for_pipe, daemon=True).start()
        deadline = time.monotonic() + timeout
        while True:
            status = wait(runner, 0)
            if status == 0:  # The runner process exited.
                return True
            if status != 258:  # WAIT_TIMEOUT
                raise ct.WinError(ct.get_last_error())
            remaining = deadline - time.monotonic()
            if remaining <= 0:
                return False
            if closed.wait(min(remaining, 0.15)):
                return True
    finally:
        close_handle(runner)


def remove_profile(work, profile):
    if profile.parent != work or not PROFILE_NAME.fullmatch(profile.name):
        raise ValueError(f"Unexpected profile path: {profile}")

    def remove_readonly(operation, path, error):
        cause = error[1]
        if isinstance(cause, FileNotFoundError):
            return
        if (isinstance(cause, PermissionError) and getattr(cause, "winerror", None) != 32
                and not is_reparse(Path(path))):
            os.chmod(path, stat.S_IWRITE | stat.S_IREAD)
            operation(path)
            return
        raise cause

    # A Dawn cache can remain locked for more than 12s after the Job is empty.
    # This deadline only covers filesystem cleanup, never the browser lifetime.
    deadline = time.monotonic() + PROFILE_CLEANUP_SECONDS
    pause = 0.12
    while True:
        try:
            # A path can change during a retry delay. Never follow a replacement
            # junction, even if it has the same name as the original profile.
            if not profile.exists():
                return
            if is_reparse(profile) or profile.resolve() != profile:
                raise ValueError(f"Unexpected profile path: {profile}")
            shutil.rmtree(profile, onerror=remove_readonly)
            return
        except FileNotFoundError:
            if not profile.exists():
                return
            if time.monotonic() >= deadline:
                raise
        except OSError as error:
            if (getattr(error, "winerror", None) not in (5, 32, 33, 145)
                    or time.monotonic() >= deadline):
                raise
        time.sleep(min(pause, max(0, deadline - time.monotonic())))
        pause = min(pause * 2, 0.9)


def prune_profiles(work):
    legacy = []
    for profile in work.glob("edge-*"):
        if not PROFILE_NAME.fullmatch(profile.name) or not profile.is_dir() or is_reparse(profile):
            continue
        marker = profile / OWNER
        if marker.is_file() and not is_reparse(marker):
            try:
                owner = int(marker.read_text(encoding="ascii"))
            except (FileNotFoundError, ValueError):
                continue
            if 0 < owner <= 0xFFFFFFFF and not process_exists(owner):
                remove_profile(work, profile)
        elif time.time() - profile.stat().st_ctime > 3600:
            children = list(profile.iterdir())
            if not children or ((profile / "Local State").is_file()
                                and not any(p.suffix in {".sqlite", ".db", ".log", ".har"}
                                            or p.name.endswith(("-wal", "-shm", "-journal"))
                                            for p in children)):
                legacy.append(profile)
    if legacy:
        active = subprocess.check_output([
            "powershell.exe", "-NoProfile", "-NonInteractive", "-Command",
            '(Get-CimInstance Win32_Process -Filter "Name=\'msedge.exe\'").CommandLine',
        ], timeout=12, text=True, errors="replace").casefold()
        for profile in legacy:
            if str(profile).casefold() not in active and profile.exists():
                remove_profile(work, profile)


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--work", required=True, type=Path)
    parser.add_argument("--timeout", required=True, type=float)
    parser.add_argument("--runner", required=True, type=int)
    parser.add_argument("--edge", type=Path, default=EDGE)
    parser.add_argument("flags", nargs=argparse.REMAINDER)
    args = parser.parse_args()
    if os.name != "nt" or not 0 < args.timeout <= 1800 or args.runner <= 0:
        parser.error("Windows, a runner PID and a timeout in (0, 1800] seconds are required")
    flags = args.flags[1:] if args.flags[:1] == ["--"] else args.flags
    if any(v.startswith(("--user-data-dir", "--remote-debugging-address"))
           or v in ("--mute-audio", "--headless", "--headless=new") for v in flags):
        parser.error("profile, headless mode, debug address and mute are managed by the launcher")
    edge = args.edge.resolve(strict=True)
    work = args.work.resolve()
    work.mkdir(parents=True, exist_ok=True)
    prune_profiles(work)
    profile = Path(tempfile.mkdtemp(prefix="edge-", dir=work))
    try:
        (profile / OWNER).write_text(str(os.getpid()), encoding="ascii")
        job = EdgeJob()
        try:
            pid = job.start(edge, [
                "--headless=new", "--mute-audio", "--remote-debugging-address=127.0.0.1",
                f"--user-data-dir={profile}", *flags,
            ])
            print(json.dumps({"pid": pid, "profile": str(profile)}), flush=True)
            if not wait_for_runner(args.runner, args.timeout):
                print(f"Edge smoke test exceeded {args.timeout:g}s", file=sys.stderr)
                return 124
        finally:
            job.close()
    finally:
        try:
            remove_profile(work, profile)
        except OSError:
            # A partially removed profile must still be recognisable on the next run.
            if profile.is_dir() and not is_reparse(profile):
                (profile / OWNER).write_text(str(os.getpid()), encoding="ascii")
            raise
    return 0


if __name__ == "__main__":
    sys.exit(main())
