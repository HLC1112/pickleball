// ------------------- E_1_19.ts 开始 -------------------
/**
 * E_1_19: 获取初始游戏状态失败事件
 *
 * 当领域服务在获取初始游戏状态过程中发生错误时，
 * 通过该事件通知上层，错误消息保存在 errorMessage 字段中。
 */
export class E_1_19 {
  // 错误消息
  readonly errorMessage: string;

  /**
   * 构造函数
   * @param errorMessage 错误描述信息
   */
  constructor(errorMessage: string) {
    this.errorMessage = errorMessage;
  }
}
// ------------------- E_1_19.ts 结束 -------------------
