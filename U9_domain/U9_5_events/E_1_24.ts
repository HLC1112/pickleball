// 文件路径: src/U9_domain/U9_5_events/E_1_24.ts

/**
 * E_1_24：设置当前语音失败事件
 * 当领域服务在更新当前语音过程中发生错误时发布此事件。
 *
 * 字段：
 *   - reason：失败原因描述，string 类型
 */
export class E_1_24 {
  readonly reason: string;

  /**
   * 构造函数接受失败原因并赋值为只读属性
   * @param reason - 失败原因描述
   */
  constructor(reason: string) {
    this.reason = reason;
  }
}
