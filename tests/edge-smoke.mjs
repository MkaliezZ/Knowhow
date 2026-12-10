import { spawn } from 'node:child_process';
import { createInterface } from 'node:readline';
import { fileURLToPath } from 'node:url';

const launcher = fileURLToPath(new URL('./edge_smoke_process.py', import.meta.url));

export async function startEdge(work, flags, { timeoutMs = 180_000, edgePath } = {}) {
  const child = spawn(process.env.KNOWHOW_PYTHON || 'python', [
    launcher, '--work', work, '--timeout', String(timeoutMs / 1000), '--runner', String(process.pid),
    ...(edgePath ? ['--edge', edgePath] : []), '--', ...flags,
  ], {
    stdio: ['pipe', 'pipe', 'inherit'],
    windowsHide: true,
    // Let the watchdog finish deleting the profile even when Node is killed.
    detached: true,
  });
  child.stdin.on('error', () => {}); // The watchdog may already have closed the pipe.
  const exit = new Promise((resolve, reject) => {
    child.once('error', reject);
    child.once('close', (code, signal) => resolve({ code, signal }));
  });
  const failure = exit.then(({ code, signal }) => {
    throw new Error(`Edge smoke launcher exited (${signal ?? code})`);
  });
  // A run can finish before anyone waits on failure.
  failure.catch(() => {});
  const lines = createInterface({ input: child.stdout });
  const ready = new Promise((resolve, reject) => {
    lines.once('line', line => {
      try {
        resolve(JSON.parse(line));
      } catch (error) {
        reject(error);
      }
    });
  });
  const startupTimer = AbortSignal.timeout(25_000);
  const startupTimeout = new Promise((_, reject) => {
    startupTimer.addEventListener('abort', () => reject(new Error('Edge startup exceeded 25s')), {
      once: true,
    });
  });
  try {
    const info = await Promise.race([ready, failure, startupTimeout]);
    return {
      ...info,
      untilExit: operation => Promise.race([operation, failure]),
      async close() {
        child.stdin.end();
        const { code, signal } = await exit;
        if (code === 124) throw new Error('Edge smoke test exceeded its time limit');
        if (code !== 0) {
          throw new Error(`Edge cleanup failed (${signal ?? code})`);
        }
      },
    };
  } catch (error) {
    child.stdin.end();
    await exit;
    throw error;
  } finally {
    lines.close();
  }
}
