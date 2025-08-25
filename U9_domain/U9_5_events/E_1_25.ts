// src/U9_domain/U9_5_events/E_1_25.ts
/**
 * E_1_25: 拍按钮事件成功事件
 * 当用户点击拍按钮后发布此事件，用于通知状态管理器播放音频序列。
 *
 * 字段：
 *   - audioSequence：音频序列，any[] 类型
 */
export class E_1_25 {
  readonly audioSequence: any[];

  /**
   * 构造函数接受音频序列并赋值为只读属性。
   * @param audioSequence - 音频序列元素数组
   */
  constructor(audioSequence: any[]) {
    this.audioSequence = audioSequence;
  }
}