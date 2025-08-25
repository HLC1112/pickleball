// dep-infra/cicd-monitor-server.cjs
// Minimal CICD Event Gateway (Express + ws)
// Endpoints:
//   GET  /                  -> "cicd-server ok"
//   GET  /api/health        -> { ok: true, events: N, wsClients: M }
//   GET  /api/events?since= -> events with ts >= since (ms)
//   POST /api/emit          -> accept event or [events], broadcast to WS
// WS:
//   ws://host:8901/ws       -> server pushes each event as JSON

const express = require('express');
const http = require('http');
const cors = require('cors');
const { WebSocketServer } = require('ws');

const PORT = Number(process.env.PORT || 8901);
const app = express();
const server = http.createServer(app);

// ---- middlewares ----
app.use(cors());
app.use(express.json({ limit: '2mb' }));
app.use(express.text({ type: ['text/*', 'application/x-ndjson'], limit: '2mb' }));

// ---- in-memory store ----
const MAX_EVENTS = 5000;
let events = []; // [{ ts, type, name, status, traceId, ... }]

// ---- websocket ----
const wss = new WebSocketServer({ server, path: '/ws' });
wss.on('connection', (ws) => {
  try {
    // 连接后推最近100条，避免空白
    const recent = events.slice(-100);
    ws.send(JSON.stringify(recent));
    console.log('[cicd-server] WS connected, send recent', recent.length);
  } catch (e) {
    console.warn('[cicd-server] WS greet failed:', e && e.message);
  }
});

function broadcast(evts) {
  const payload = JSON.stringify(Array.isArray(evts) ? evts : [evts]);
  wss.clients.forEach((client) => {
    if (client.readyState === 1) client.send(payload);
  });
}

// ---- helpers ----
function normalizeOne(e) {
  const now = Date.now();
  if (!e || typeof e !== 'object') return null;
  return {
    ts: Number(e.ts ?? now),
    type: String(e.type || 'LOG'), // CMD | EVT | API | LOG
    name: String(e.name || ''),
    status: String(e.status || 'running'), // running | success | failure | warning
    traceId: String(e.traceId || `srv-${now}`),
    origin: e.origin || null,
    handler: e.handler || null,
    data: e.data || null,
  };
}
function pushEvents(arr) {
  for (const e of arr) {
    const ne = normalizeOne(e);
    if (ne) events.push(ne);
  }
  if (events.length > MAX_EVENTS) {
    events = events.slice(-MAX_EVENTS);
  }
}

// ---- routes ----
app.get('/', (_req, res) => {
  res.type('text/plain').send('cicd-server ok');
});

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, events: events.length, wsClients: wss.clients.size, time: Date.now() });
});

app.get('/api/events', (req, res) => {
  const since = Number(req.query.since || 0);
  if (Number.isNaN(since)) return res.status(400).json({ error: 'since must be number (ms)' });
  const out = events.filter((e) => e.ts >= since);
  res.json(out);
});

app.post('/api/emit', (req, res) => {
  try {
    let payload = req.body;

    // 如果客户端用 text/plain 发来字符串，尝试解析 JSON
    if (typeof payload === 'string') {
      payload = JSON.parse(payload);
    }

    if (!payload) return res.status(400).json({ error: 'empty body' });

    const list = Array.isArray(payload) ? payload : [payload];
    pushEvents(list);
    broadcast(list);

    res.json({ ok: true, received: list.length });
  } catch (err) {
    console.error('[cicd-server] POST /api/emit failed:', err && err.message);
    res.status(400).send(String(err));
  }
});

// ---- start ----
server.listen(PORT, () => {
  console.log(`[cicd-server] listening on http://localhost:${PORT}`);
  console.log(`[cicd-server] ws endpoint: ws://localhost:${PORT}/ws`);
  console.log(`[cicd-server] rest poll:  http://localhost:${PORT}/api/events?since=`);
});
