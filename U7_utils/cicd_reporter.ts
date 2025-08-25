// src/U7_utils/cicd_reporter.ts
// 统一 CICD 监控事件上报（CMD/EVT/API/LOG）+ 全链路(parentId/span)
// - setBase/getBase 支持运行期切换
// - 自动补 http:// + 去尾斜杠
// - 轻度脱敏
// - 仅作为上报工具类，不承载业务判断

type Origin = {
  module?: string; // 例如: src/U14_FSM/bleMachine.ts
  fn?: string;
};
type Handler = Origin;

type CicdEvent = {
  ts: number;
  type: 'CMD' | 'EVT' | 'API' | 'LOG';
  name: string;
  status: 'running' | 'success' | 'failure' | 'warning';
  traceId: string;
  traceKey?: string;

  // 全链路关键
  parentId?: string;
  span?: string;

  origin?: Origin;
  handler?: Handler;
  data?: any;
};

const LS_KEY = 'CICD_MONITOR_BASE';
function normalizeBase(x: string): string {
  if (!x) return '';
  const trimmed = x.replace(/\/+$/, '');
  return /^https?:\/\//i.test(trimmed) ? trimmed : `http://${trimmed}`;
}
const DEFAULT_BASE = 'http://127.0.0.1:8901';

let BASE: string = normalizeBase(uni.getStorageSync(LS_KEY) || DEFAULT_BASE);
try { console.log('[CICDReporter] BASE init =', BASE); } catch {}

function setBase(url: string) {
  BASE = normalizeBase(url);
  uni.setStorageSync(LS_KEY, BASE);
  try { console.log('[CICDReporter] BASE set to', BASE); } catch {}
}
function getBase() { return BASE; }

function sanitize(x: any) {
  try {
    const s = JSON.stringify(x ?? {});
    return JSON.parse(
      s
        .replace(/authToken"\s*:\s*".*?"/gi, 'authToken":"***"')
        .replace(/password"\s*:\s*".*?"/gi, 'password":"***"')
        .replace(/authorization"\s*:\s*".*?"/gi, 'authorization":"***"')
    );
  } catch { return x; }
}

/* ---------- Trace 生成与复用 ---------- */
const traces: Record<string, string> = {};
function newTrace(key: string) {
  const id = `app-${key}-${Date.now().toString(36)}-${Math.random().toString(16).slice(2, 6)}`;
  traces[key] = id;
  return id;
}
function getTrace(key: string) {
  return traces[key] || newTrace(key);
}

/* ---------- 实际上报 ---------- */
async function emit(events: CicdEvent[] | CicdEvent) {
  const payload = Array.isArray(events) ? events : [events];
  try {
    await uni.request({
      url: `${BASE}/api/emit`,
      method: 'POST',
      header: { 'Content-Type': 'application/json' },
      data: payload.map(e => ({ ...e, data: sanitize(e.data) })),
      timeout: 5000
    });
  } catch (err) {
    try { console.warn('[CICDReporter] emit fail ->', BASE, err); } catch {}
  }
}

/* ---------- 对外 API ---------- */
export const CICDReporter = {
  setBase, getBase,
  newTrace, getTrace,

  /** 上报 CMD（running） */
  cmd(name: string, key: string, meta: { traceId?: string; parentId?: string; span?: string; origin?: Origin }, data?: any) {
    const traceId = meta.traceId || getTrace(key);
    return emit({
      ts: Date.now(),
      type: 'CMD',
      name,
      status: 'running',
      traceId,
      traceKey: key,
      parentId: meta.parentId,
      span: meta.span,
      origin: meta.origin,
      data
    });
  },

  /** 上报 EVT（默认 success） */
  evt(name: string, key: string, status: CicdEvent['status'] = 'success', meta: { traceId?: string; parentId?: string; span?: string; handler?: Handler }, data?: any) {
    const traceId = meta.traceId || getTrace(key);
    return emit({
      ts: Date.now(),
      type: 'EVT',
      name,
      status,
      traceId,
      traceKey: key,
      parentId: meta.parentId,
      span: meta.span,
      handler: meta.handler,
      data
    });
  },

  /** API start/end（严格按 API 类型上报，绝不伪装成 CMD/EVT） */
  apiStart(method: string, path: string, key: string, meta: { traceId?: string; parentId?: string; span?: string; origin?: Origin }, body?: any) {
    const traceId = meta.traceId || getTrace(key);
    return emit({
      ts: Date.now(),
      type: 'API',
      name: `${method} ${path}`,
      status: 'running',
      traceId,
      traceKey: key,
      parentId: meta.parentId,
      span: meta.span,
      origin: meta.origin,
      data: { body: sanitize(body) }
    });
  },

  apiEnd(method: string, path: string, key: string, ok: boolean, meta: { traceId?: string; parentId?: string; span?: string; handler?: Handler }, resp?: any) {
    const traceId = meta.traceId || getTrace(key);
    return emit({
      ts: Date.now(),
      type: 'API',
      name: `${method} ${path}`,
      status: ok ? 'success' : 'failure',
      traceId,
      traceKey: key,
      parentId: meta.parentId,
      span: meta.span,
      handler: meta.handler,
      data: { data: sanitize(resp) }
    });
  },

  log(line: string, key = 'log') {
    return emit({
      ts: Date.now(),
      type: 'LOG',
      name: `LOG: ${line}`,
      status: 'running',
      traceId: getTrace(key),
      traceKey: key
    });
  }
};
