/*
 * ===================================================================
 * 文件: U3_api/ROC_api.ts
 * 职责: ROC 设备相关 API + 统一日志
 * ===================================================================
 */
import { getWithToast, postWithToast } from './apiToast';
import type {
  RocInitResponseDTO,
  RocCheckRequestDTO, RocCheckResponseDTO,
  RocConnectRequestDTO, RocConnectResponseDTO,
  RocDisconnectRequestDTO, RocDisconnectResponseDTO,
  RocForgetRequestDTO, RocForgetResponseDTO,
  RocEventProcessRequestDTO, RocEventProcessResponseDTO,
  RocUpdateColorRequestDTO, RocUpdateColorResponseDTO, RocGetColorsResponseDTO
} from '../U13_dto/ROC_DTO';

/* ------------------------------ 日志工具（保留不变） ------------------------------ */
const SENSITIVE_KEYS = new Set<string>([
  'authToken', 'token', 'authorization', 'Authorization',
  'X-Device-ID', 'deviceId', 'rocId', 'userId', 'FunTimeID', 'X-User-ID'
]);
function has(fn: any) { return typeof fn === 'function'; }
function genReqId(): string { return `${Math.random().toString(36).slice(2, 6)}-${Date.now().toString(36).slice(-4)}`; }
function maskString(v: string): string { if (!v) return '***'; if (v.length <= 6) return '***'; return `${v.slice(0, 3)}***${v.slice(-3)}`; }
function redact(obj: any, depth = 2): any {
  if (obj == null || typeof obj !== 'object') return obj;
  if (depth <= 0) return Array.isArray(obj) ? `[Array(${obj.length})]` : '[Object]';
  const out: any = Array.isArray(obj) ? [] : {};
  for (const k of Object.keys(obj)) {
    const v = (obj as any)[k];
    if (SENSITIVE_KEYS.has(k)) { out[k] = typeof v === 'string' ? maskString(v) : '***'; continue; }
    out[k] = (v != null && typeof v === 'object') ? redact(v, depth - 1) : (typeof v === 'string' && v.length > 200 ? `${v.slice(0, 200)}…(${v.length})` : v);
  }
  return out;
}
function openGroup(label: string) { if (has((console as any).groupCollapsed)) (console as any).groupCollapsed(label); else console.log(label); }
function closeGroup() { if (has((console as any).groupEnd)) (console as any).groupEnd(); }
export function withRocLogging<TRes>(name: string, fn: () => Promise<TRes>): () => Promise<TRes>;
export function withRocLogging<TReq, TRes>(name: string, fn: (req: TReq) => Promise<TRes>): (req: TReq) => Promise<TRes>;
export function withRocLogging(name: string, fn: any) {
  return async (req?: any) => {
    const id = genReqId();
    const t0 = (typeof performance !== 'undefined' && has(performance?.now)) ? performance.now() : Date.now();
    const title = `[ROC_api][${name}] #${id}`;
    try {
      openGroup(`${title} ▶ Request`); console.log('payload =', req !== undefined ? redact(req) : '(none)'); closeGroup();
      const res = await fn(req);
      const t1 = (typeof performance !== 'undefined' && has(performance?.now)) ? performance.now() : Date.now();
      openGroup(`${title} ◀ Response (${(t1 - t0).toFixed(1)}ms)`); console.log('data    =', redact(res)); closeGroup();
      return res;
    } catch (err: any) {
      const t1 = (typeof performance !== 'undefined' && has(performance?.now)) ? performance.now() : Date.now();
      openGroup(`${title} ✖ Error (${(t1 - t0).toFixed(1)}ms)`); console.error('error   =', redact(err?.response || err?.data || err)); closeGroup();
      throw err;
    }
  };
}

/* ------------------------------ 实际 ROC API（已接入 toast） ------------------------------ */

// 初始化（加载类：成功提示）
export const rocInit = withRocLogging<{ [key: string]: any }, RocInitResponseDTO>(
  'Init',
  async (payload?: { [key: string]: any }) => {
    const response = await getWithToast<RocInitResponseDTO>('/ROC', payload, { mode: 'success' });
    return response as unknown as RocInitResponseDTO;
  }
);

// Check（用户动作：成功/失败都提示）
export const rocCheck = withRocLogging<RocCheckRequestDTO, RocCheckResponseDTO>(
  'Check',
  async (payload) => {
    console.log(`/ROC/Check payload =`, JSON.stringify(payload));
    const response = await postWithToast<RocCheckResponseDTO>('/ROC/Check', payload, { mode: 'auto' });
    console.log(` Response:`, response);
    return response as unknown as RocCheckResponseDTO;
  }
);

// Connect（用户动作：成功/失败都提示）
export const rocConnect = withRocLogging<RocConnectRequestDTO, RocConnectResponseDTO>(
  'Connect',
  async (payload) => {
    console.log(`/ROC/Connect payload =`, JSON.stringify(payload));
    const response = await postWithToast<RocConnectResponseDTO>('/ROC/Connect', payload, { mode: 'auto' });
    console.log(` Response:`, response);
    return response as unknown as RocConnectResponseDTO;
  }
);

// Disconnect（用户动作：成功/失败都提示）
export const rocDisconnect = withRocLogging<RocDisconnectRequestDTO, RocDisconnectResponseDTO>(
  'Disconnect',
  async (payload) => {
    console.log(`/ROC/Disconnect payload =`, JSON.stringify(payload));
    const response = await postWithToast<RocDisconnectResponseDTO>('/ROC/Disconnect', payload, { mode: 'auto' });
    console.log(` Response:`, response);
    return response as unknown as RocDisconnectResponseDTO;
  }
);

// Forget（用户动作：成功/失败都提示）
export const rocForget = withRocLogging<RocForgetRequestDTO, RocForgetResponseDTO>(
  'Forget',
  async (payload) => {
    console.log(`/ROC/Forget payload =`, JSON.stringify(payload));
    const response = await postWithToast<RocForgetResponseDTO>('/ROC/Forget', payload, { mode: 'auto' });
    console.log(` Response:`, response);
    return response as unknown as RocForgetResponseDTO;
  }
);

// EventProcess（后台事件处理：仅失败提示，避免骚扰）
export const rocEventProcess = withRocLogging<RocEventProcessRequestDTO, RocEventProcessResponseDTO>(
  'EventProcess',
  async (payload) => {
    try {
      console.log(`/ROC/EventProcess payload =`, JSON.stringify(payload));
      const response = await postWithToast<RocEventProcessResponseDTO>('/ROC/EventProcess', payload, { mode: 'error' });
      console.log(` Response:`, response);
      return response as unknown as RocEventProcessResponseDTO;
    } catch (error) {
      console.error(`✖ Error`, error);
      throw error;
    }
  }
);

// UpdateColor（用户动作：成功/失败都提示）
export async function rocUpdateColor(payload: RocUpdateColorRequestDTO): Promise<RocUpdateColorResponseDTO> {
  const uniqueId = Math.random().toString(36).substring(2, 6);
  const trace = `[ROC_api][UpdateColor] #${uniqueId}`;
  try {
    console.log(`${trace} ▶ Request`);
    console.log(`payload =`, JSON.stringify(payload));
    const response = await postWithToast<RocUpdateColorResponseDTO>('/ROC/UpdateColor', payload, { mode: 'auto' });
    console.log(`${trace} ◀ Response`, response);
    return response as unknown as RocUpdateColorResponseDTO;
  } catch (error) {
    console.error(`${trace} ✖ Error`, error);
    throw error;
  }
}

// GetColors（加载类：成功提示）
export const rocGetColors = withRocLogging<{ [key: string]: any }, RocGetColorsResponseDTO>(
  'GetColors',
  async (payload?: { [key: string]: any }) => {
    const response = await getWithToast<RocGetColorsResponseDTO>('/ROC/Colors', payload, { mode: 'success' });
    return response as unknown as RocGetColorsResponseDTO;
  }
);
