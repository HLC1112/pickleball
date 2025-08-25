// 文件路径: src/U9_domain/U9_5_events/E_1_23.ts

/**
 * E_1_23：设置当前语音成功事件
 * 当领域服务成功更新当前语音后发布此事件。
 *
 * 字段：
 *   - currentVoice：当前语音，string 类型
 *   - voiceOptions：可选语音列表，string[] 类型
 */
export class E_1_23 {
  readonly currentVoice: string;
  readonly voiceOptions: string[];

  /**
   * 构造函数接受当前语音和最新的可选语音列表并赋值为只读属性
   * @param currentVoice  - 更新后的当前语音
   * @param voiceOptions  - 更新后的语音选项列表
   */
  constructor(currentVoice: string, voiceOptions: string[]) {
    this.currentVoice = currentVoice;
    this.voiceOptions = voiceOptions;
  }
}
