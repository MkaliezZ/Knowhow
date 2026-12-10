import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { mkdtemp, mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createInterface } from 'node:readline';
import { test } from 'node:test';
import { setTimeout as delay } from 'node:timers/promises';
import { fileURLToPath } from 'node:url';
import { startEdge } from './edge-smoke.mjs';

const browserFlags = [
  '--disable-background-networking', '--no-first-run', '--enable-automation',
  '--remote-debugging-port=0', '--autoplay-policy=no-user-gesture-required', 'about:blank',
];

async function eventually(check, description) {
  for (let attempt = 0; attempt < 100; attempt++) {
    try {
      const result = await check();
      if (result) return result;
    } catch (error) {
      if (error.code !== 'ENOENT') throw error;
    }
    await delay(100);
  }
  throw new Error(`Timed out waiting for ${description}`);
}

async function verifyMuteControl(profile) {
  const [port] = (await eventually(
    () => readFile(join(profile, 'DevToolsActivePort'), 'utf8'), 'the CDP port',
  )).split('\n');
  const response = await fetch(`http://127.0.0.1:${port}/json/version`, { signal: AbortSignal.timeout(3000) });
  const socket = new WebSocket((await response.json()).webSocketDebuggerUrl);
  const answer = new Promise((resolve, reject) => {
    socket.addEventListener('open', () => socket.send(JSON.stringify({
      id: 1, method: 'Browser.getBrowserCommandLine',
    })), { once: true });
    socket.addEventListener('error', reject, { once: true });
    socket.addEventListener('message', ({ data }) => resolve(JSON.parse(data)), { once: true });
  });
  try {
    const commandLine = (await answer).result.arguments;
    assert(commandLine.includes('--mute-audio'));
    assert(commandLine.includes('--autoplay-policy=no-user-gesture-required'));
  } finally {
    socket.close();
  }
}

if (process.argv[2] === '--orphan-test') {
  const edge = await startEdge(process.argv[3], browserFlags);
  console.log(JSON.stringify(edge));
  await delay(120_000);
} else {
  test('Windows smoke Edge stops on cleanup, timeout, and runner death', {
    skip: process.platform !== 'win32', timeout: 45_000,
  }, async () => {
    const work = await mkdtemp(join(tmpdir(), 'knowhow-edge-test-'));
    try {
      const stale = join(work, 'edge-stale');
      await mkdir(stale);
      await writeFile(join(stale, '.knowhow-edge-owner'), '4294967294');
      const report = join(work, 'result.json');
      await writeFile(report, '{}');

      const success = await startEdge(work, browserFlags);
      try {
        assert.deepEqual((await readdir(work)).sort(), [success.profile.split(/[\\/]/).at(-1), 'result.json'].sort());
        await success.untilExit(verifyMuteControl(success.profile));
      } finally {
        await success.close();
      }
      assert.deepEqual(await readdir(work), ['result.json']);

      await assert.rejects(async () => {
        const failing = await startEdge(work, browserFlags);
        try {
          await failing.untilExit(Promise.reject(new Error('intentional assertion failure')));
        } finally {
          await failing.close();
        }
      }, /intentional assertion failure/);
      assert.deepEqual(await readdir(work), ['result.json']);

      const timed = await startEdge(work, browserFlags, { timeoutMs: 1500 });
      try {
        await assert.rejects(timed.untilExit(new Promise(() => {})), /exited \(124\)/);
      } finally {
        await assert.rejects(timed.close(), /time limit/);
      }
      assert.deepEqual(await readdir(work), ['result.json']);

      const caller = spawn(process.execPath, [fileURLToPath(import.meta.url), '--orphan-test', work], {
        stdio: ['ignore', 'pipe', 'inherit'], windowsHide: true,
      });
      const lines = createInterface({ input: caller.stdout });
      try {
        const { pid } = JSON.parse(await new Promise((resolve, reject) => {
          lines.once('line', resolve);
          caller.once('error', reject);
          caller.once('exit', (_, signal) => reject(new Error(`Smoke runner exited ${signal}`)));
        }));
        assert(caller.kill());
        await eventually(async () => (await readdir(work)).length === 1, 'orphan profile cleanup');
        assert.throws(() => process.kill(pid, 0), { code: 'ESRCH' });
      } finally {
        caller.kill();
        lines.close();
      }
    } finally {
      await rm(work, { recursive: true, force: true });
    }
  });
}
