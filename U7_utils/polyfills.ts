/*
 * ===================================================================
 * 文件: U7_utils/polyfills.ts (新文件)
 * BOK编码: APP.L3.POLYFILL.AbortController#POLY001@v1
 * 职责: 为 uni-app 的原生运行环境提供 AbortController 的 Polyfill，以确保 XState v5 的 fromPromise 能够正常工作。
 * ===================================================================
*/
// U7_utils/polyfills.ts

(() => {
  // 取全局对象
  const g: any =
    (typeof globalThis !== 'undefined' && globalThis) ||
    (typeof self !== 'undefined' && self) ||
    (typeof window !== 'undefined' && window) ||
    (typeof global !== 'undefined' && global) ||
    {};

  if (typeof g.AbortController === 'undefined') {
    class PolyAbortSignal {
      aborted = false;
      // 兼容常见库的 onabort 监听
      onabort: null | (() => void) = null;
      addEventListener(_: string, __: any) { /* no-op */ }
      removeEventListener(_: string, __: any) { /* no-op */ }
      dispatchEvent(_: any) {
        if (typeof this.onabort === 'function') this.onabort();
        return true;
      }
    }

    class PolyAbortController {
      public signal: PolyAbortSignal;
      constructor() {
        this.signal = new PolyAbortSignal();
      }
      abort() {
        if (this.signal.aborted) return;
        this.signal.aborted = true;
        this.signal.dispatchEvent({ type: 'abort' });
      }
    }

    g.AbortController = PolyAbortController;
    g.AbortSignal = PolyAbortSignal;
    console.log('[Polyfill] AbortController polyfilled for this runtime');
  }
})();