// U9_domain/U9_5_events/E_1_11.ts
/**
 * E_1_11: 用户登录失败事件
 * 包含：失败原因描述（字符串）
 */
export class E_1_11 {
  readonly reason: string;
  constructor(reason: string) {
    this.reason = reason;
  }
}
