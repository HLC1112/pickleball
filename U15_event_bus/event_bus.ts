/*
 * ===================================================================
 * 文件: src/U15_event_bus/event_bus.ts
 * BOK编码: APP.L3.INFRA.EventBus#BUS001@v2.0-trace-fullchain
 * 职责:
 *  - 提供全局唯一 mitt 事件总线 (eventBus)
 *  - CMD/EVT 统一埋点：CMD 在 emit 侧上报(running)；EVT 在 on/handler 侧上报(success)
 *  - 自动生成 / 继承 traceId
 *  - 自动生成 span，并注入 parentId → span，形成“父触发子”的拓扑
 *  - 自动从调用栈解析 origin/handler 为「完整文件路径」
 *  - 向全局暴露“环境 Trace 上下文”（ambient context），API 层可读取并自动挂链
 * ===================================================================
*/

import mitt from 'mitt';
import { CICDReporter } from '@/U7_utils/cicd_reporter';
import type { RocCheckResponseDTO } from '@/U13_dto/ROC_DTO';

/* ----------------------------- 类型 ----------------------------- */
export interface TraceOrigin {
  module?: string; // 例如：src/U14_FSM/bleMachine.ts
  fn?: string;     // 例如：requestDeviceCheckAction
}

export interface TracePayload {
  traceId?: string;
  traceKey?: string;

  // 事件/步骤的拓扑关系
  parentId?: string; // 指向父步骤的 span
  span?: string;     // 当前步骤的 span

  // 代码位置信息
  origin?: TraceOrigin;   // 发送方（emit）
  handler?: TraceOrigin;  // 处理方（on/handler）

  // 状态机可选状态
  stateBefore?: string;
  stateAfter?: string;

  // 其余业务字段
  [key: string]: any;
}

/* ----------------------------- 事件表 ----------------------------- */
type AppEvents = {
  // --- 命令 (CMD) ---
  'CMD:START_AUTO_CONNECT': TracePayload | void;
  'CMD:MANUAL_SCAN': TracePayload | void;
  'CMD:CONNECT_DEVICE': TracePayload & { deviceId: string };
  'CMD:DISCONNECT_DEVICE': TracePayload & { deviceId: string };
  'CMD:FORGET_DEVICE': TracePayload & { deviceId: string; position: number };
  'CMD:PROCESS_BLE_NOTIFICATION': TracePayload & { deviceId: string; value: ArrayBuffer };
  'CMD:ROC_INIT': TracePayload | void;
  'CMD:CHECK_DEVICE': TracePayload & { device: UniApp.BluetoothDevice };
  'CMD:FORGET_ROC': TracePayload & { deviceId: string; position: number };
  // 颜色管理
  'CMD:FETCH_COLOR_CONFIG': TracePayload | void;
  'CMD:UPDATE_TEAM_COLOR': TracePayload & { position: 0 | 1; colorCode: string };

  // --- 事件 (EVT) ---
  'EVT:DEVICE_DISCOVERED': TracePayload & { device: UniApp.BluetoothDevice };
  'EVT:DEVICE_CONNECTED': TracePayload & { deviceId: string };
  'EVT:DEVICE_DISCONNECTED': TracePayload & { deviceId: string };
  'EVT:DEVICE_CHECK_SUCCESS': TracePayload & RocCheckResponseDTO;
  'EVT:DEVICE_CHECK_FAILED': TracePayload & { error: string };
  'EVT:NOTIFICATION_PROCESSED': TracePayload & Record<string, any>;
  'EVT:ROC_INIT_DONE': TracePayload | void;
  'EVT:ROC_INIT_FAILED': TracePayload & { error: string };
  'EVT:FORGET_DONE': TracePayload & { deviceId: string; position: number };
  'EVT:FORGET_FAILED': TracePayload & { deviceId: string; position: number; error: string };
  // 颜色管理
  'EVT:COLOR_CONFIG_FETCHED': TracePayload & { colors: any[] };
  'EVT:COLOR_UPDATE_SUCCESS': TracePayload & { position: 0 | 1; colorCode: string };
  'EVT:COLOR_UPDATE_FAILED': TracePayload & { position: 0 | 1; error: string };
};

/* ----------------------------- 工具 ----------------------------- */
const _idSeed = (() => { let i = 1; return () => (i++).toString(36); })();
const _spanSeed = (() => { let i = 1; return () => `sp_${(i++).toString(36)}_${Date.now().toString(36)}`; })();

function newTraceId(key = 'trace'): string {
  const t = Date.now().toString(36);
  return `${key}-${_idSeed()}-${t}`;
}
function defaultKeyFromType(type: string): string {
  const raw = type.includes(':') ? type.split(':')[1] : type;
  return raw.toLowerCase();
}

/** 解析调用栈，提取“第一个非 event_bus.ts 的源文件路径 + 函数名” */
function inferCallsite(): TraceOrigin {
  try {
    const e = new Error();
    const st = String(e.stack || '').split('\n');
    // 过滤掉 event_bus 自己、原生/内部
    const line = st.find(l =>
      /\/src\/.+\.(ts|js|vue)/.test(l) &&
      !/\/src\/U15_event_bus\/event_bus\.ts/.test(l)
    );
    if (!line) return {};
    // 捕获 (file:line:col)
    const mPath = line.match(/(\/src\/[^\s\):]+?\.(ts|js|vue))/);
    const mFn   = line.match(/at\s+([^\s]+)\s+\(/);
    const module = mPath ? mPath[1].replace(/^.*?(\/src\/)/, 'src/') : undefined;
    const fn = mFn ? mFn[1] : undefined;
    return { module, fn };
  } catch { return {}; }
}

/* ----------------------------- 全局“环境 Trace 上下文” ----------------------------- */
/**
 * 让 API 层在“同一次事件处理”中能够自动继承 traceId/parentId/origin。
 * 形式很轻量：入 handler 前 push，出 handler 后 pop。
 */
type AmbientCtx = { traceId: string; traceKey: string; span: string; origin?: TraceOrigin; handler?: TraceOrigin };
const AMBIENT_KEY = '__APP_TRACE_CTX_STACK__';

function getStack(): AmbientCtx[] {
  const g = (globalThis as any);
  if (!Array.isArray(g[AMBIENT_KEY])) g[AMBIENT_KEY] = [];
  return g[AMBIENT_KEY];
}
function peekCtx(): AmbientCtx | undefined {
  const s = getStack();
  return s[s.length - 1];
}
function pushCtx(ctx: AmbientCtx) {
  getStack().push(ctx);
  (globalThis as any).__APP_TRACE_CTX__ = ctx; // 兼容老代码读取当前 ctx
}
function popCtx() {
  const s = getStack();
  s.pop();
  (globalThis as any).__APP_TRACE_CTX__ = s[s.length - 1];
}

/* ----------------------------- bus 实例 ----------------------------- */
const _bus = mitt<AppEvents>();
export const eventBus = _bus as any; // 我们会覆写 on/off/emit

/* ----------------------------- emit 包装：只上报 CMD ----------------------------- */
const _rawEmit = _bus.emit.bind(_bus);

(eventBus as any).emit = (type: string, payload?: any) => {
  // 1) 生成/继承 trace
  const origin = inferCallsite();
  const parent = peekCtx(); // 如果在某个 handler 中，会拿到父节点
  const p: TracePayload = (payload && typeof payload === 'object') ? payload : ({} as any);

  if (!p.traceKey) p.traceKey = defaultKeyFromType(type);
  if (!p.traceId)  p.traceId  = parent?.traceId || newTraceId(p.traceKey);

  // parentId 指向“父 handler 的 span”
  if (!p.parentId && parent?.span) p.parentId = parent.span;
  if (!p.span) p.span = _spanSeed();
  if (!p.origin) p.origin = origin; // 发送方来源：完整文件路径

  // 2) 只有 CMD 在 emit 侧上报（running）
  if (type.startsWith('CMD:')) {
    CICDReporter?.cmd?.(type, p.traceKey!, {
      traceId: p.traceId!,
      parentId: p.parentId,
      span: p.span,
      origin: p.origin
    }, { ...p });
  }
  _rawEmit(type as any, p as any);
};

/* ----------------------------- on/off 包装：在 handler 侧上报 EVT ----------------------------- */
const _rawOn  = _bus.on.bind(_bus);
const _rawOff = _bus.off.bind(_bus);
const _wrapMap = new Map<Function, Function>();

function on<K extends keyof AppEvents>(type: K, handler: (payload: AppEvents[K]) => void) {
  // 包一层：进入时建立 AmbientCtx；EVT 在 handler 侧上报 success
  const wrapped = (payload: any) => {
    const callsite = inferCallsite();
    const p: TracePayload = (payload && typeof payload === 'object') ? payload : ({} as any);
    // 有些上游没给 span，这里兜底
    if (!p.span) p.span = _spanSeed();
    // 建立本次处理上下文（让下游 emit / API 自动继承 parentId）
    const ctx: AmbientCtx = {
      traceId: p.traceId || newTraceId(defaultKeyFromType(String(type))),
      traceKey: p.traceKey || defaultKeyFromType(String(type)),
      span: p.span!,
      origin: p.origin,
      handler: callsite
    };
    pushCtx(ctx);

    // EVT 在“被处理”一侧上报，能得到准确的 handler.module
    if (String(type).startsWith('EVT:')) {
      CICDReporter?.evt?.(String(type), ctx.traceKey, 'success', {
        traceId: ctx.traceId,
        parentId: p.parentId,
        span: ctx.span,
        handler: callsite
      }, { ...p, handler: callsite });
    }

    try {
      handler(payload as any);
    } finally {
      popCtx();
    }
  };
  _wrapMap.set(handler as any, wrapped);
  _rawOn(type as any, wrapped as any);
}

function off<K extends keyof AppEvents>(type: K, handler: (payload: AppEvents[K]) => void) {
  const wrapped = (_wrapMap.get(handler as any) || handler) as any;
  _rawOff(type as any, wrapped);
  _wrapMap.delete(handler as any);
}

// 覆写实例方法 & 额外导出
(eventBus as any).on  = on as any;
(eventBus as any).off = off as any;

export { on, off };

/* ----------------------------- 调试辅助 ----------------------------- */
export function getAmbientTrace() { return peekCtx(); }
