// U9_domain/U9_5_events/E_1_13.ts
/**
 * E_1_13: 用户注册失败事件
 * 包含失败原因的描述信息（字符串）
 */
export class E_1_13 {
  readonly reason: string;
  constructor(reason: string) {
    this.reason = reason;
  }
}
