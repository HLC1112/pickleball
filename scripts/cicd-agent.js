// scripts/cicd-agent.js
/* eslint-disable no-console */
const { spawn } = (() => { try { return require('cross-spawn'); } catch { return require('child_process'); } })();
const WebSocket = (() => { try { return require('ws'); } catch { return null; } })();

const BASE = process.env.CICD_MONITOR_BASE || 'http://localhost:8901';
const WS_URL = process.env.CICD_MONITOR_WS || 'ws://localhost:8901/ws';
const TOKEN  = process.env.CICD_MONITOR_TOKEN || '';
const LABEL  = process.env.CICD_LABEL || '';   // 可加构建/环境标签
const GIT_SHA = process.env.GIT_SHA || '';
const BRANCH  = process.env.GIT_BRANCH || '';
const PIPE_ID = process.env.CI_PIPELINE_ID || process.env.GITHUB_RUN_ID || '';

const args = process.argv.slice(2);
const splitIdx = args.indexOf('--');
if (splitIdx === -1) {
  console.error('Usage: node scripts/cicd-agent.js [--label xxx] -- <your command> [args]');
  process.exit(2);
}

let label = 'run';
const labelIdx = args.indexOf('--label');
if (labelIdx !== -1 && args[labelIdx + 1]) label = args[labelIdx + 1];

const cmd = args[splitIdx + 1];
const cmdArgs = args.slice(splitIdx + 2);
if (!cmd) {
  console.error('Missing command after --');
  process.exit(2);
}

// traceId
const traceId = `trace_${Date.now()}_${Math.random().toString(16).slice(2, 8)}`;

async function postEvents(events) {
  try {
    await fetch(`${BASE}/api/events`, {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        ...(TOKEN ? { 'x-monitor-token': TOKEN } : {})
      },
      body: JSON.stringify(Array.isArray(events) ? events : [events]),
    });
  } catch (e) {
    // 静默失败，避免影响被包裹进程
  }
}

let ws = null;
function wsSend(obj) {
  try {
    if (ws && ws.readyState === 1) ws.send(JSON.stringify(obj));
  } catch (_) {}
}

function makeBaseEvent(partial) {
  const now = Date.now();
  return Object.assign({
    ts: now,
    traceId,
    data: {
      env: { LABEL, label, GIT_SHA, BRANCH, PIPE_ID },
    }
  }, partial);
}

function startWs() {
  if (!WebSocket) return;
  try {
    ws = new WebSocket(WS_URL);
    ws.onopen = () => console.log('[agent] ws connected', WS_URL);
    ws.onerror = () => {};
    ws.onclose = () => {};
  } catch (_) {}
}

(async function run() {
  console.log(`[agent] trace=${traceId} cmd="${cmd} ${cmdArgs.join(' ')}"`);

  startWs();

  // 开始事件
  const startEvt = makeBaseEvent({
    type: 'CMD',
    name: `CMD:RUN_${label.toUpperCase()}`,
    status: 'running',
    origin: { cls: 'CICDAgent', module: 'scripts/cicd-agent.js', fn: 'run' }
  });
  wsSend([startEvt]); postEvents([startEvt]);

  const child = spawn(cmd, cmdArgs, { stdio: ['ignore', 'pipe', 'pipe'], shell: process.platform === 'win32' });
  child.stdout.setEncoding('utf8');
  child.stderr.setEncoding('utf8');

  function onLine(line, stream) {
    const trimmed = line.replace(/\r?\n$/, '');
    if (!trimmed) return;
    const kind = stream === 'stderr' ? 'warning' : 'running';

    const logEvt = makeBaseEvent({
      type: 'LOG',
      name: `${stream.toUpperCase()}:${label}`,
      status: kind,
      handler: { cls: 'ChildProcess', module: cmd, fn: 'stdio' },
      data: { line: trimmed }
    });
    wsSend([logEvt]); postEvents([logEvt]);

    // 粗粒度识别 PASS/FAIL
    if (/(\bFAIL|\berror\b)/i.test(trimmed)) {
      const failEvt = makeBaseEvent({
        type: 'EVT',
        name: `EVT:${label.toUpperCase()}_FAIL_HINT`,
        status: 'warning',
        handler: { cls: 'CICDAgent', module: 'scripts/cicd-agent.js', fn: 'heuristic' },
        data: { line: trimmed }
      });
      wsSend([failEvt]); postEvents([failEvt]);
    }
  }

  child.stdout.on('data', chunk => String(chunk).split(/\r?\n/).forEach(l => onLine(l, 'stdout')));
  child.stderr.on('data', chunk => String(chunk).split(/\r?\n/).forEach(l => onLine(l, 'stderr')));

  child.on('close', (code) => {
    const ok = Number(code) === 0;
    const endEvt = makeBaseEvent({
      type: 'EVT',
      name: `EVT:RUN_${label.toUpperCase()}_${ok ? 'SUCCESS' : 'FAILURE'}`,
      status: ok ? 'success' : 'failure',
      handler: { cls: 'CICDAgent', module: 'scripts/cicd-agent.js', fn: 'close' },
      data: { exitCode: code }
    });
    wsSend([endEvt]); postEvents([endEvt]);
    setTimeout(() => process.exit(code || 0), 50);
  });

  process.on('SIGINT', () => child.kill('SIGINT'));
  process.on('SIGTERM', () => child.kill('SIGTERM'));
})();
