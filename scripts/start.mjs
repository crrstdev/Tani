import fs from 'node:fs';
import net from 'node:net';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const hostname = process.env.HOSTNAME || '0.0.0.0';
const parsedPort = Number.parseInt(process.env.PORT || '3000', 10);
const port = Number.isFinite(parsedPort) && parsedPort > 0 ? parsedPort : 3000;

process.env.NODE_ENV = 'production';
process.env.HOSTNAME = hostname;
process.env.PORT = String(port);

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function isPortAvailable(host, targetPort) {
  return new Promise((resolve) => {
    const tester = net.createServer();
    tester.unref();

    tester.once('error', (err) => {
      if (err && err.code === 'EADDRINUSE') {
        resolve(false);
        return;
      }
      resolve(true);
    });

    tester.once('listening', () => {
      tester.close(() => resolve(true));
    });

    tester.listen(targetPort, host);
  });
}

function readArgv(pid) {
  try {
    return fs
      .readFileSync(`/proc/${pid}/cmdline`, 'utf8')
      .split('\0')
      .filter(Boolean);
  } catch {
    return [];
  }
}

function readParentPid(pid) {
  try {
    const stat = fs.readFileSync(`/proc/${pid}/stat`, 'utf8');
    const closeParen = stat.lastIndexOf(')');
    if (closeParen === -1) return null;
    const fields = stat.slice(closeParen + 2).trim().split(/\s+/);
    const ppid = Number.parseInt(fields[1], 10);
    return Number.isFinite(ppid) ? ppid : null;
  } catch {
    return null;
  }
}

function readCwd(pid) {
  try {
    return fs.readlinkSync(`/proc/${pid}/cwd`);
  } catch {
    return '';
  }
}

function isNodeProcess(argv) {
  const bin = path.basename(argv[0] || '');
  return bin === 'node' || bin === 'nodejs' || bin.startsWith('next-server');
}

function isNextDevProcess(argv) {
  if (!argv || argv.length < 2) return false;
  for (let i = 0; i < argv.length - 1; i++) {
    const token = argv[i];
    const nextToken = argv[i + 1];
    if (
      (token === 'next' || token.endsWith('/next') || token.endsWith('/next.js')) &&
      nextToken === 'dev'
    ) {
      return true;
    }
  }
  return false;
}

function findOrphanedServerPids() {
  if (!fs.existsSync('/proc')) return [];

  const matches = [];
  const entries = fs.readdirSync('/proc');
  const standaloneDir = path.join(rootDir, '.next', 'standalone');

  for (const entry of entries) {
    if (!/^\d+$/.test(entry)) continue;
    const pid = Number.parseInt(entry, 10);
    if (pid === process.pid || pid <= 1) continue;

    const argv = readArgv(pid);
    if (argv.length === 0) continue;
    if (!isNodeProcess(argv)) continue;
    if (isNextDevProcess(argv)) continue;

    const cmd = argv.join(' ');
    const cwd = readCwd(pid);
    const inThisApp =
      cwd === rootDir || cwd === standaloneDir || (cwd && cwd.startsWith(`${rootDir}${path.sep}`));

    const isStandaloneOrStarter = argv.some(
      (arg) =>
        arg.endsWith('.next/standalone/server.js') ||
        arg.endsWith('scripts/start.mjs')
    );

    let isOrphanedNextServer = false;
    if (argv[0].startsWith('next-server') && inThisApp) {
      const ppid = readParentPid(pid);
      const parentArgv = ppid ? readArgv(ppid) : [];
      // Never kill the `next-server` worker supervised by `next dev`
      isOrphanedNextServer = ppid === 1 || !isNextDevProcess(parentArgv);
    }

    if ((isStandaloneOrStarter && inThisApp) || isOrphanedNextServer) {
      matches.push({ pid, cmd });
    }
  }

  return matches;
}

function isAlive(pid) {
  try {
    process.kill(pid, 0);
    return true;
  } catch {
    return false;
  }
}

async function releaseOrphanedPort() {
  const orphans = findOrphanedServerPids();
  if (orphans.length === 0) return false;

  for (const orphan of orphans) {
    try {
      console.log(
        `[start] Stopping stale server process (PID ${orphan.pid}) to free port ${port}...`
      );
      process.kill(orphan.pid, 'SIGTERM');
    } catch {
      // Ignore processes we do not own or that already exited
    }
  }

  const deadline = Date.now() + 3500;
  while (Date.now() < deadline) {
    if (await isPortAvailable(hostname, port)) return true;
    await sleep(150);
  }

  for (const orphan of orphans) {
    if (!isAlive(orphan.pid)) continue;
    try {
      process.kill(orphan.pid, 'SIGKILL');
    } catch {
      // Ignore if already exited or inaccessible
    }
  }

  const killDeadline = Date.now() + 1500;
  while (Date.now() < killDeadline) {
    if (await isPortAvailable(hostname, port)) return true;
    await sleep(100);
  }

  return await isPortAvailable(hostname, port);
}

async function main() {
  let available = await isPortAvailable(hostname, port);

  if (!available) {
    available = await releaseOrphanedPort();
  }

  if (!available) {
    console.error(
      `[start] Port ${port} on ${hostname} is already in use by another process. Stop the existing server (such as a running dev server) or set a different PORT environment variable.`
    );
    process.exit(1);
  }

  const standaloneEntry = path.join(rootDir, '.next', 'standalone', 'server.js');
  if (fs.existsSync(standaloneEntry)) {
    const require = createRequire(import.meta.url);
    require(standaloneEntry);
    return;
  }

  const nextBin = path.join(rootDir, 'node_modules', '.bin', 'next');
  const child = spawn(
    nextBin,
    ['start', '-H', hostname, '-p', String(port)],
    {
      cwd: rootDir,
      stdio: 'inherit',
      env: process.env,
    }
  );

  const forwardSignal = (signal) => {
    if (!child.killed) {
      child.kill(signal);
    }
  };

  process.on('SIGTERM', () => forwardSignal('SIGTERM'));
  process.on('SIGINT', () => forwardSignal('SIGINT'));

  child.on('exit', (code, signal) => {
    if (signal) {
      process.kill(process.pid, signal);
      return;
    }
    process.exit(code ?? 0);
  });
}

main().catch((err) => {
  console.error('[start] Failed to launch server:', err);
  process.exit(1);
});
