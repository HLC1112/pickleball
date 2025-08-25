// ===================================================================
// FILE: src/U7_utils/toast.ts
// 用途：统一提取后端 message，并按“前缀字节规则”进行提示
// 规则：message 以 "$1" 开头 → overlay toast；以 "$2" 开头 → modal；否则不提示
// 说明：覆盖旧的 mode（auto/success/error/silent）行为，仅保留 suppressWhen() 作为硬降噪
// ===================================================================

export type ToastMode = 'auto' | 'success' | 'error' | 'silent'; // 兼容旧类型签名
// 为兼容旧调用保留（不再生效，仅占位）
export type LongStrategy = 'truncate' | 'modal';

export interface ToastOptions {
  /**（已忽略）旧展示模式；现在仅基于 message 前缀是否为 $1/$2 决定是否展示 */
  mode?: ToastMode;
  /** 兜底文案（后端缺 message 时使用）——新规则下不会触发展示，但保留字段以兼容 */
  successText?: string;
  errorText?: string;
  /** 固定时长(ms)，不传则按文本长度自适应（2000ms~10000ms） */
  duration?: number;
  /** 降噪：返回 true 时强制不展示（高优先级） */
  suppressWhen?: () => boolean;

  /** 文案精简函数：若需要可传入；默认不精简（原样展示） */
  shorten?: (raw: string) => string;

  // ↓↓↓ 以下参数为向后兼容保留，不再触发 modal/toast 截断逻辑 ↓↓↓
  longStrategy?: LongStrategy;
  maxLen?: number;
  modalTitle?: string;
  copyOnLong?: boolean;
  iconOverride?: 'success' | 'none';
  alwaysModal?: boolean;

  /** 覆盖视觉类别（默认 success/error/info）——仅影响 $1 的 overlay 颜色 */
  kindOverride?: 'info' | 'success' | 'error';
}

/** ----------------------------- 工具函数 ----------------------------- */

/** 默认不精简，保持原文完整展示 */
function identityShorten(raw: string) { return String(raw ?? ''); }

/**
 * 提取后端 message 的原文（不填默认值、不做兜底），用于前缀判断。
 * 返回 undefined 表示没有 message。
 */
export function extractServerMessageRaw(payload: any): string | undefined {
  try {
    const candidate =
      payload?.message ??
      payload?.data?.message ??
      payload?.Data?.message ??
      payload?.errMsg ??
      payload?.statusText;
    if (candidate == null) return undefined;
    const s = String(candidate);
    const trimmed = s.trim();
    return trimmed.length > 0 ? trimmed : undefined;
  } catch {
    return undefined;
  }
}

/** 若仍需在少量场合获取“带兜底”的消息，可使用此方法（本文件内部不再用于决定是否展示） */
export function extractServerMessage(payload: any, fallback?: string): string {
  const raw = extractServerMessageRaw(payload);
  if (raw != null) return raw;
  const f = String(fallback ?? 'OK').trim();
  return f.length > 0 ? f : 'OK';
}

/** 兼容老项目使用到的“语义精简”，如需仍可在调用处传入 shorten: shortenDefault */
export function shortenDefault(raw: string): string {
  const s = String(raw ?? '').trim();
  if (/^(\$1|\$2)/.test(s)) {
    // 保留首两字节规则：只对去掉前缀后的正文做精简
    const body = s.slice(2).trimStart();
    if (/got questions list for ui with app_id/i.test(body)) return '$1 Settings loaded';
    if (/posted answers for app id/i.test(body))          return '$1 Settings saved';
    if (/roc connected/i.test(body))                      return '$1 Device connected';
    if (/roc color updated/i.test(body))                  return '$1 Color updated';
    if (/roc connectable/i.test(body))                    return '$1 Device connectable';
    if (/upload score ok/i.test(body))                    return '$1 Score uploaded';
    return s;
  }
  // 无前缀时按旧规则（但最终不会展示）
  if (/got questions list for ui with app_id/i.test(s)) return 'Settings loaded';
  if (/posted answers for app id/i.test(s))          return 'Settings saved';
  if (/roc connected/i.test(s))                      return 'Device connected';
  if (/roc color updated/i.test(s))                  return 'Color updated';
  if (/roc connectable/i.test(s))                    return 'Device connectable';
  if (/upload score ok/i.test(s))                    return 'Score uploaded';
  return s;
}

/** 解析消息前缀与正文：返回 tag('$1'|'$2'|null) 与去除前缀后的 text */
type MsgTag = '$1' | '$2' | null;
function parseMessageTag(raw: string): { tag: MsgTag; text: string } {
  const s = String(raw ?? '');
  if (s.startsWith('$1')) return { tag: '$1', text: s.slice(2).trimStart() };
  if (s.startsWith('$2')) return { tag: '$2', text: s.slice(2).trimStart() };
  return { tag: null, text: s };
}

/** ------------------------ 黑色半透明弹窗实现（H5/App-Plus） ------------------------ */

/** 是否可直接操作 DOM（H5/App-Plus 的 WebView） */
function canUseDom(): boolean {
  return typeof window !== 'undefined' && typeof document !== 'undefined';
}

let hostEl: HTMLDivElement | null = null;
let stackEl: HTMLDivElement | null = null;
let styleInjected = false;

function ensureStyle() {
  if (!canUseDom() || styleInjected) return;
  const style = document.createElement('style');
  style.setAttribute('type', 'text/css');
  style.setAttribute('data-u7-toast', '1');
  style.textContent = `
  .u7t-host{position:fixed;inset:0;pointer-events:none;z-index:999999;}
  .u7t-stack{position:absolute;left:50%;bottom:64px;transform:translateX(-50%);
    display:flex;flex-direction:column;gap:10px;max-width:92vw;}
  .u7t-toast{background:rgba(0,0,0,0.78);color:#fff;border-radius:12px;
    padding:10px 14px;box-shadow:0 6px 18px rgba(0,0,0,0.25);pointer-events:none;
    max-width:92vw;max-height:68vh;overflow:auto;white-space:pre-wrap;word-break:break-word;
    font-size:14px;line-height:20px;opacity:0;transform:translateY(6px);
    transition:opacity 160ms ease, transform 160ms ease;}
  .u7t-toast.show{opacity:1;transform:translateY(0);}
  .u7t-toast.leave{opacity:0;transform:translateY(6px);}
  .u7t-toast.k-success{background:rgba(18,134,58,0.85);}
  .u7t-toast.k-error{background:rgba(176,40,40,0.85);}
  .u7t-toast.k-info{background:rgba(0,0,0,0.78);}
  `;
  document.head.appendChild(style);
  styleInjected = true;
}

function ensureHost() {
  if (!canUseDom()) return;
  if (!hostEl) {
    hostEl = document.createElement('div');
    hostEl.className = 'u7t-host';
    document.body.appendChild(hostEl);
  }
  if (!stackEl) {
    stackEl = document.createElement('div');
    stackEl.className = 'u7t-stack';
    hostEl!.appendChild(stackEl);
  }
}

function calcDurationByText(text: string, fixed?: number): number {
  if (typeof fixed === 'number' && fixed > 0) return fixed;
  const len = (text ?? '').length;
  const ms = 2200 + Math.ceil(len / 10) * 250;
  return Math.max(2000, Math.min(ms, 10000)); // 2s ~ 10s
}

/** Overlay toast：黑色半透明小弹窗（自动消失，内容不截断） */
function showOverlayToast(
  text: string,
  kind: 'info' | 'success' | 'error',
  opts?: ToastOptions
) {
  // 非 H5 环境兜底：退化到系统 toast/日志
  if (!canUseDom()) {
    const duration = calcDurationByText(text, opts?.duration);
    try {
      uni.showToast({ title: text, icon: 'none', duration });
    } catch {
      console.log('[toast]', kind, text);
    }
    return;
  }

  ensureStyle();
  ensureHost();

  const div = document.createElement('div');
  div.className = `u7t-toast k-${kind}`;
  div.textContent = text ?? ''; // 安全：不渲染 HTML
  stackEl!.appendChild(div);

  // 进场
  requestAnimationFrame(() => div.classList.add('show'));

  // 定时离场 + 移除
  const duration = calcDurationByText(text, opts?.duration);
  const leaveAt = duration - 160; // 给 160ms 动画
  const leaveTimer = window.setTimeout(() => div.classList.add('leave'), Math.max(0, leaveAt));
  const removeTimer = window.setTimeout(() => {
    try { stackEl!.removeChild(div); } catch {}
    window.clearTimeout(leaveTimer);
    window.clearTimeout(removeTimer);
  }, duration);
}

/** Modal：按客户要求，对 $2 走系统级对话框 */
function showModalBox(text: string, opts?: ToastOptions) {
  const title = opts?.modalTitle ?? 'Tips';
  try {
    uni.showModal({ title, content: text, showCancel: false });
  } catch {
    // H5 非 uni 环境兜底
    if (typeof window !== 'undefined') {
      window.alert(`${title}\n\n${text}`);
    } else {
      console.log('[modal]', title, text);
    }
  }
}

/** ------------------------- 统一调用入口（新规则） ------------------------- */

/**
 * 成功类提示：仅当 message 以 "$1" 或 "$2" 开头时展示。
 * - "$1" → overlay toast（默认 kind=success，可通过 kindOverride 改为 info）
 * - "$2" → modal
 * - 无前缀/其他 → 不展示
 */
export function handleToastOnSuccess(resp: any, opts?: ToastOptions | ToastMode) {
  const o: ToastOptions = typeof opts === 'string' ? { mode: opts } : (opts ?? {});
  if (o.suppressWhen?.()) return;

  const msgRaw = extractServerMessageRaw(resp);
  if (!msgRaw) return; // 无消息 → 不展示

  const { tag, text } = parseMessageTag((o.shorten ?? identityShorten)(msgRaw));
  if (tag === '$1') {
    const kind = o.kindOverride ?? 'success';
    showOverlayToast(text, kind, o);
  } else if (tag === '$2') {
    showModalBox(text, o);
  } else {
    // 无前缀：不展示
    return;
  }
}

/**
 * 失败类提示：仅当 message 以 "$1" 或 "$2" 开头时展示。
 * - "$1" → overlay toast（默认 kind=error，可通过 kindOverride 覆盖）
 * - "$2" → modal
 * - 无前缀/其他 → 不展示
 */
export function handleToastOnError(err: any, opts?: ToastOptions | ToastMode) {
  const o: ToastOptions = typeof opts === 'string' ? { mode: opts } : (opts ?? {});
  if (o.suppressWhen?.()) return;

  const msgRaw = extractServerMessageRaw(err);
  if (!msgRaw) return; // 无消息 → 不展示

  const { tag, text } = parseMessageTag((o.shorten ?? identityShorten)(msgRaw));
  if (tag === '$1') {
    const kind = o.kindOverride ?? 'error';
    showOverlayToast(text, kind, o);
  } else if (tag === '$2') {
    showModalBox(text, o);
  } else {
    // 无前缀：不展示
    return;
  }
}

/** 便捷方法（手动调用场景保持可用，不影响上面的新规则） */
export function toastSuccess(msg: string, opts?: Omit<ToastOptions, 'mode'>) {
  showOverlayToast(msg, opts?.kindOverride ?? 'success', opts);
}
export function toastError(msg: string, opts?: Omit<ToastOptions, 'mode'>) {
  showOverlayToast(msg, opts?.kindOverride ?? 'error', opts);
}
export function toastInfo(msg: string, opts?: Omit<ToastOptions, 'mode'>) {
  showOverlayToast(msg, opts?.kindOverride ?? 'info', opts);
}
