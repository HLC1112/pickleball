// 文件路径: D:/greenbloo/now_program/my-vue3-uniapp/src/U9_domain/U9_5_events/P_3/P_3_V_1_F.ts

/**
 * P_3_V_1_F: 初始化设备设置失败事件
 * 当 P_3_D_1 服务执行失败时发布此事件。
 *
 * 字段：
 *   - reason：失败原因描述，string 类型
 */
export class P_3_V_1_F {
  readonly reason: string;

  /**
   * 构造函数接受失败原因并赋值为只读属性
   * @param reason - 失败原因说明
   */
  constructor(reason: string) {
    this.reason = reason;
  }
}
