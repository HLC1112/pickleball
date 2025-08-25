// src/U9_domain/U9_5_events/E_1_26.ts
/**
 * E_1_26: 拍按钮事件失败事件
 * 当拍按钮事件处理失败时发布此事件，携带失败原因。
 *
 * 字段：
 *   - reason: 失败原因描述，string 类型
 */
export class E_1_26 {
  readonly reason: string;

  /**
   * 构造函数接受失败原因并赋值为只读属性。
   * @param reason - 失败原因描述
   */
  constructor(reason: string) {
    this.reason = reason;
  }
}
