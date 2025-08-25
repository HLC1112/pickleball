/*
 * ===================================================================
 * 文件: src/U3_api/apiClient.ts (已修改：控制台完整打印请求头/体/响应，默认不开启脱敏)
 * BOK编码: APP.L3.INFRA.ApiClient#HTTP001@v2.4-trace-fullchain
 * 职责:
 *  - 统一封装 uni.request
 *  - 自动附带 APPID、设备标识、认证头
 *  - 软取消 (SoftCancelToken)
 *  - ★ API Start/End 直接上报为 API（不再伪装 CMD/EVT）
 *  - ★ 自动读取“环境 Trace 上下文”(__APP_TRACE_CTX__)
 *  - ★ 控制台日志：每次请求都完整打印 HEADERS/QUERY/BODY/RESPONSE（JSON，多行，未脱敏）
 *    ⚠ 埋点上报仍使用脱敏字段，避免把密钥上传
 *
 * 【调试开关】（可选）
 *   - 运行时强制开启：globalThis.__UNSAFE_DEBUG_FULL_HEADERS__ = true
 *   - 运行时强制关闭：globalThis.__UNSAFE_DEBUG_FULL_HEADERS__ = false
 *   - 本地存储：uni.setStorageSync('__UNSAFE_DEBUG_FULL_HEADERS__', '1'|'0')
 *   - 默认：未设置时为 true（即未脱敏打印），便于当前调试
 * ===================================================================
 */
import { CICDReporter } from '@/U7_utils/cicd_reporter';

const APP_ID: string   = '2154411f-a9a1-451e-9b92-d8db15037faf';
const BASE_URL: string = 'https://pietest.funtimepb.com/v2';
const NEW_USER_AUTH_STORAGE_KEY = 'funtime_user_auth_manual';
const OLD_USER_AUTH_STORAGE_KEY = 'auth';

export interface APIResponse<T = Record<string, any>> {
  status: number;
  message?: string;
  funTimeID?: string;
  matchID?: string;
  Data?: T;
  [key: string]: any;
}

type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE';

export interface TraceOrigin { module?: string; fn?: string; }
export interface TraceMeta {
  traceId?: string;
  traceKey?: string;
  parentId?: string;
  span?: string;
  origin?: TraceOrigin;
  handler?: TraceOrigin;
  requestId?: string;
  statusCode?: number;
  businessStatus?: number;
  businessMessage?: string;
  requestUrl?: string;
  headers?: Record<string, any>;
}

function isPlainObject(val: any): val is Record<string, any> {
  return val != null && typeof val === 'object' && !Array.isArray(val);
}
function toQueryString(obj?: Record<string, any>): string {
  if (!isPlainObject(obj)) return '';
  const parts: string[] = [];
  for (const key of Object.keys(obj)) {
    const v = obj[key];
    if (v === undefined || v === null || v === '') continue;
    const k = encodeURIComponent(key);
    if (Array.isArray(v)) {
      for (const item of v) {
        if (item === undefined || item === null || item === '') continue;
        parts.push(`${k}=${encodeURIComponent(String(item))}`);
      }
    } else if (isPlainObject(v)) {
      parts.push(`${k}=${encodeURIComponent(JSON.stringify(v))}`);
    } else {
      parts.push(`${k}=${encodeURIComponent(String(v))}`);
    }
  }
  return parts.join('&');
}

/** 软取消 */
class SoftCancelToken {
  private _canceled = false;
  cancel() { this._canceled = true; }
  get canceled() { return this._canceled; }
}
type MaybeToken = SoftCancelToken | undefined;

const nextId = (() => { let i = 1; return () => `req_${(i++).toString(36)}_${Date.now().toString(36)}`; })();

/** 头/体脱敏（仅用于埋点上报；控制台日志默认未脱敏） */
function redact(value: any): any {
  try {
    const maskToken = (s: string) => (typeof s === 'string' && s.length > 8) ? `${s.slice(0,4)}****${s.slice(-4)}` : '****';
    const deep = (obj: any): any => {
      if (!isPlainObject(obj)) return obj;
      const out: Record<string, any> = {};
      for (const k of Object.keys(obj)) {
        const key = k.toLowerCase();
        const v = obj[k];
        if (v == null) { out[k] = v; continue; }
        if (['authorization', 'authtoken', 'x-auth-token', 'token', 'password'].includes(key)) out[k] = maskToken(String(v));
        else if (isPlainObject(v)) out[k] = deep(v);
        else out[k] = v;
      }
      return out;
    };
    return Array.isArray(value) ? value.map(v => redact(v)) : deep(value);
  } catch { return value; }
}

/** 控制台是否打印“未脱敏原文” —— 默认 true（便于当前调试） */
function shouldLogFullForConsole(): boolean {
  try {
    const g = (globalThis as any).__UNSAFE_DEBUG_FULL_HEADERS__;
    if (typeof g === 'boolean') return g;
  } catch {}
  try {
    const s = uni.getStorageSync?.('__UNSAFE_DEBUG_FULL_HEADERS__');
    if (s === '1' || s === 1 || s === true) return true;
    if (s === '0' || s === 0 || s === false) return false;
  } catch {}
  // 默认开启未脱敏输出，满足当前“不要 * ”的调试需求
  return true;
}

/** 控制台输出：未脱敏/JSON 多行 */
function dumpJSON(name: string, val: any) {
  try {
    const v = shouldLogFullForConsole() ? val : redact(val);
    // 统一用多行 JSON 打印，避免 [Object] 折叠/截断
    console.log(`${name}(JSON)=\n` + JSON.stringify(v, null, 2));
  } catch {
    console.log(name + '=', val);
  }
}

/** 统一上报 API（仍用脱敏数据） */
function buildTraceKey(method: HttpMethod, path: string) {
  return `${method}_${path.replace(/^\/+/, '').replace(/[^\w]+/g, '_').replace(/_+/g, '_').toLowerCase()}`;
}
function reportAPI(phase: 'running' | 'success' | 'failure', method: HttpMethod, path: string, meta: TraceMeta, data?: any) {
  const key = meta.traceKey || buildTraceKey(method, path);
  if (phase === 'running') {
    return (CICDReporter as any).apiStart?.(method, path, key, {
      traceId: meta.traceId,
      parentId: meta.parentId,
      span: meta.span,
      origin: meta.origin
    }, data);
  }
  return (CICDReporter as any).apiEnd?.(method, path, key, phase === 'success', {
    traceId: meta.traceId,
    parentId: meta.parentId,
    span: meta.span,
    handler: meta.handler || meta.origin
  }, data);
}

/** 从 payload 挖 meta；并返回真正要发给后端的干净体 */
const META_KEYS = new Set(['_traceId','_traceKey','_parentId','_span','_origin','_handler']);
function extractTraceAndSanitize(payload?: Record<string, any>): {
  clean: Record<string, any> | undefined;
  metaFromPayload: { traceId?: string; traceKey?: string; parentId?: string; span?: string; origin?: TraceOrigin; handler?: TraceOrigin; };
} {
  if (!isPlainObject(payload)) return { clean: payload, metaFromPayload: {} };
  const clean: Record<string, any> = {};
  const metaFromPayload: any = {};
  for (const k of Object.keys(payload)) {
    if (META_KEYS.has(k)) {
      if (k === '_traceId')  metaFromPayload.traceId  = payload[k];
      if (k === '_traceKey') metaFromPayload.traceKey = payload[k];
      if (k === '_parentId') metaFromPayload.parentId = payload[k];
      if (k === '_span')     metaFromPayload.span     = payload[k];
      if (k === '_origin')   metaFromPayload.origin   = payload[k];
      if (k === '_handler')  metaFromPayload.handler  = payload[k];
    } else {
      clean[k] = payload[k];
    }
  }
  return { clean, metaFromPayload };
}

/** 读取“环境 Trace 上下文” */
function ambient() {
  const g = (globalThis as any).__APP_TRACE_CTX__ || undefined;
  return g as { traceId?: string; traceKey?: string; span?: string; origin?: TraceOrigin };
}

/** 控制台分组日志（兼容无 groupCollapsed 的端） */
function has(fn: any) { return typeof fn === 'function'; }
function openGroup(label: string) { if (has((console as any).groupCollapsed)) (console as any).groupCollapsed(label); else console.log(label); }
function closeGroup() { if (has((console as any).groupEnd)) (console as any).groupEnd(); }

/* ----------------------------- ApiClient ----------------------------- */
class ApiClient {
  private deviceId: string;
  constructor(private readonly baseURL: string = BASE_URL, private readonly appID: string = APP_ID) {
    try {
      const info = uni.getSystemInfoSync?.();
      this.deviceId = (info && (info as any).deviceId) ? (info as any).deviceId : this.appID;
    } catch (e) {
      console.error('[ApiClient] Failed to get deviceId, using APP_ID as fallback.', e);
      this.deviceId = this.appID;
    }
    console.info(`[ApiClient] Initialized with baseURL: ${this.baseURL} and Device-ID: ${this.deviceId}`);
  }
  public createCancelToken() { return new SoftCancelToken(); }

  private async request<T = any>(method: HttpMethod, path: string, rawPayload?: Record<string, any>, cancelToken?: MaybeToken): Promise<APIResponse<T>> {
    const url = `${this.baseURL}${path}`;

    const headers: Record<string, any> = {
      'Content-Type': 'application/json',
      'X-Device-ID': this.deviceId,
    };

    // 平台头动态化
    try {
      const sys = uni.getSystemInfoSync?.();
      headers['X-Platform'] = (sys?.platform ? String(sys.platform) : 'H5');
    } catch {
      headers['X-Platform'] = 'H5';
    }

    // 兼容新/旧本地会话存储键，尽可能找出 token/userId
    try {
      const parseMaybe = (v: any) => {
        if (!v) return undefined;
        if (typeof v === 'string') { try { return JSON.parse(v); } catch { return undefined; } }
        return v;
      };
      const a = parseMaybe(uni.getStorageSync(NEW_USER_AUTH_STORAGE_KEY));
      const b = parseMaybe(uni.getStorageSync(OLD_USER_AUTH_STORAGE_KEY));
      const authData: any = a || b || {};

      const rawToken = authData?.authToken ?? authData?.token ?? '';
      const uidVal   = authData?.userId ?? authData?.userID ?? authData?.UserID ?? authData?.funTimeID ?? authData?.FunTimeID ?? authData?.uid ?? '';
      const uid = uidVal !== undefined && uidVal !== null ? String(uidVal) : '';

      if (rawToken) {
        headers['Authorization'] = rawToken.startsWith('Bearer ') ? rawToken : `Bearer ${rawToken}`;
        // 兼容老后端
        headers['AuthToken']     = rawToken;
        headers['X-Auth-Token']  = rawToken;
      } else {
        headers['Authorization'] = '';
      }
      headers['X-User-ID'] = uid || '0';
    } catch (e) {
      console.error('[ApiClient] Failed to read auth storage, sending as logged out.', e);
      headers['Authorization'] = '';
      headers['X-User-ID'] = '0';
    }

    const { clean: payload, metaFromPayload } = extractTraceAndSanitize(rawPayload);
    let requestUrl = url;
    let body: any = undefined;

    if (method === 'GET') {
      const hasParams = payload && Object.keys(payload).length > 0;
      if (hasParams) {
        const qs = toQueryString(payload!);
        if (qs) requestUrl = `${url}?${qs}`;
      }
    } else {
      body = { APPID: this.appID, ...(payload || {}) };
    }

    // ---- Trace ----
    const requestId = nextId();
    const defaultKey = buildTraceKey(method, path);

    const amb = ambient();
    const traceKey = metaFromPayload.traceKey || amb?.traceKey || defaultKey;
    const traceId  = metaFromPayload.traceId  || amb?.traceId  || `${traceKey}-${requestId}`;
    const parentId = metaFromPayload.parentId || amb?.span;
    const span     = metaFromPayload.span     || undefined;
    const origin   = metaFromPayload.origin   || amb?.origin || { module: 'src/U3_api/apiClient.ts', fn: 'request' };

    if (traceId) headers['X-Trace-Id'] = traceId;

    // 控制台 —— 请求前分组日志（URL / Headers / Query/Body）
    const t0 = (typeof performance !== 'undefined' && typeof performance.now === 'function') ? performance.now() : Date.now();
    const titleBase = `[ApiClient] ${method} ${path} #${requestId} (traceId=${traceId || '-'})`;
    openGroup(`${titleBase} ▶ Request`);
    console.log('URL    =', requestUrl);
    dumpJSON('HEADERS', headers);
    if (method === 'GET') {
      dumpJSON('QUERY', isPlainObject(payload) ? payload : {});
    } else {
      dumpJSON('BODY', body ?? {});
    }
    closeGroup();

    // 埋点上报（使用脱敏数据）
    reportAPI('running', method, path, {
      traceId, traceKey, parentId, span, origin,
      requestId, requestUrl, headers: redact(headers)
    }, method === 'GET' ? { query: payload } : redact(body));

    // 真正发请求
    return new Promise((resolve, reject) => {
      if (cancelToken?.canceled) {
        const err = new Error('Request canceled (soft) before send');
        openGroup(`${titleBase} ✖ Error (canceled before send)`);
        console.error('error =', err.message);
        closeGroup();
        reportAPI('failure', method, path, { traceId, traceKey, parentId, span, origin, requestId }, { error: err.message });
        return reject(err);
      }

      uni.request({
        url: requestUrl,
        method,
        header: headers,
        data: body,
        dataType: 'json',
        timeout: 10000,

        success: (res) => {
          const t1 = (typeof performance !== 'undefined' && typeof performance.now === 'function') ? performance.now() : Date.now();
          const dur = (t1 - t0).toFixed(1);

          if (cancelToken?.canceled) {
            const err = new Error('Request canceled (soft) after response');
            openGroup(`${titleBase} ✖ Error (after response, ${dur}ms)`);
            console.error('error =', err.message);
            closeGroup();
            reportAPI('failure', method, path, { traceId, traceKey, parentId, span, origin, requestId, statusCode: res.statusCode }, { error: err.message });
            return reject(err);
          }

          const okHttp = res.statusCode >= 200 && res.statusCode < 300;

          // 控制台 —— 响应分组日志
          openGroup(`${titleBase} ◀ Response (${dur}ms)`);
          console.log('status =', res.statusCode);
          dumpJSON('data', res.data);
          closeGroup();

          if (okHttp) {
            const resp = res.data as APIResponse<T>;
            // 埋点上报仍用脱敏
            reportAPI('success', method, path, { traceId, traceKey, parentId, span, origin, requestId, statusCode: res.statusCode }, redact(resp));
            resolve(resp);
          } else {
            reportAPI('failure', method, path, { traceId, traceKey, parentId, span, origin, requestId, statusCode: res.statusCode }, redact(res.data));
            reject(new Error(`HTTP Error ${res.statusCode}`));
          }
        },

        fail: (err) => {
          const t1 = (typeof performance !== 'undefined' && typeof performance.now === 'function') ? performance.now() : Date.now();
          const dur = (t1 - t0).toFixed(1);

          openGroup(`${titleBase} ✖ Error (${dur}ms)`);
          dumpJSON('headers', headers);
          console.error('error   =', err?.errMsg || 'network failure');
          closeGroup();

          console.error(`[ApiClient] Request failed for ${requestUrl}`, err);
          reportAPI('failure', method, path, { traceId, traceKey, parentId, span, origin, requestId }, { error: err?.errMsg || 'network failure' });
          reject(new Error(`Network request failed: ${err?.errMsg || 'unknown error'}`));
        },
      });
    });
  }

  private async handleRequest<T>(method: HttpMethod, path: string, payload?: Record<string, any>, cancelToken?: MaybeToken): Promise<APIResponse<T>> {
    try {
      const resp = await this.request<T>(method, path, payload, cancelToken);
      return resp;
    } catch (error) { throw error; }
  }

  public async get<T = any>(path: string, params?: Record<string, any>, cancelToken?: MaybeToken): Promise<APIResponse<T>> {
    return this.handleRequest('GET', path, params, cancelToken);
  }
  public async post<T = any>(path: string, body: Record<string, any>, cancelToken?: MaybeToken): Promise<APIResponse<T>> {
    return this.handleRequest('POST', path, body, cancelToken);
  }
  public async put<T = any>(path: string, body: Record<string, any>, cancelToken?: MaybeToken): Promise<APIResponse<T>> {
    return this.handleRequest('PUT', path, body, cancelToken);
  }
  public async delete<T = any>(path: string, body?: Record<string, any>, cancelToken?: MaybeToken): Promise<APIResponse<T>> {
    return this.handleRequest('DELETE', path, body, cancelToken);
  }
}

export const apiClient = new ApiClient();
export type { SoftCancelToken as CancelToken };
