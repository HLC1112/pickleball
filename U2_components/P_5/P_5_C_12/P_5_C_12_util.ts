// U2_components/P_5/P_5_C_12/P_5_C_12_util.ts
// 说明：修正为真正的 util，而非 UI 的重复体。
// 提供一些轻量工具，避免与 UI 同名造成的误用。

export function buildInfoMessage(): string {
  return 'This is the settings page. All changes are saved when you press OK.';
}

export function noop(): void {
  // intentionally empty
}
