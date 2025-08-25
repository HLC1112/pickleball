// C:/sources/pickleball_ts/my-vue3-uniapp/src/U9_domain/U9_2_aggregates/T_2_0_0.ts
// ------------------- T_2_0_0.ts 开始 -------------------

import { T_2_0_1 }  from "../U9_4_value-objects/T_2_0_1.js";  // 趣味时间ID
import { T_2_0_2 }  from "../U9_4_value-objects/T_2_0_2.js";  // 语音选项
import { T_2_0_3 }  from "../U9_4_value-objects/T_2_0_3.js";  // 当前语音
import { T_2_0_4 }  from "../U9_4_value-objects/T_2_0_4.js";  // 多少分结束
import { T_2_0_5 }  from "../U9_4_value-objects/T_2_0_5.js";  // 净胜多少分
import { T_2_0_6 }  from "../U9_4_value-objects/T_2_0_6.js";  // 封顶分
import { T_2_0_7 }  from "../U9_4_value-objects/T_2_0_7.js";  // 是否换边
import { T_2_0_8 }  from "../U9_4_value-objects/T_2_0_8.js";  // 遮罩层显示时间
import { T_2_0_9 }  from "../U9_4_value-objects/T_2_0_9.js";  // 是否锁定摇杆
import { T_2_0_10 } from "../U9_4_value-objects/T_2_0_10.js"; // 低电量报警百分比

export class T_2_0_0 {
  // --------------------------------------------------------------
  // 聚合根：趣味时间 - 编码 T_2_0_0
  // --------------------------------------------------------------
  // 字段说明：
  //   T_2_0_1  趣味时间ID：唯一标识趣味时间                 (string)
  //   T_2_0_2  语音选项：存储趣味时间中的语音选项配置        (string[])
  //   T_2_0_3  当前语音：记录趣味时间中的当前语音信息        (string)
  //   T_2_0_4  多少分结束：定义结束趣味时间所需达到的分数     (number)
  //   T_2_0_5  净胜多少分：定义结束趣味时间所需的净胜分数     (number)
  //   T_2_0_6  封顶分：设置趣味时间中允许获得的最高得分上限  (number)
  //   T_2_0_7  是否换边：标记是否需要换边                   (boolean)
  //   T_2_0_8  遮罩层显示时间：记录遮罩层显示时长           (number)
  //   T_2_0_9  是否锁定摇杆：指示是否锁定摇杆               (boolean)
  //   T_2_0_10 低电量报警百分比：设置低电量报警的百分比阈值  (number)
  // --------------------------------------------------------------

  /* 说明：
   * funTimeId 依旧使用只读修饰符以保证聚合根标识不被修改；
   * voiceOptions / currentVoice 需要在运行期被更新，因此取消 readonly。
   */

  public readonly funTimeId: T_2_0_1;           // 趣味时间ID
  public voiceOptions: T_2_0_2;                 // 语音选项
  public currentVoice: T_2_0_3;                 // 当前语音

  public readonly finishScore: T_2_0_4;         // 多少分结束
  public readonly netVictoryScore: T_2_0_5;     // 净胜多少分
  public readonly topScore: T_2_0_6;            // 封顶分
  public readonly needSwapSide: T_2_0_7;        // 是否换边
  public readonly maskDisplayTime: T_2_0_8;     // 遮罩层显示时间
  public readonly isJoystickLocked: T_2_0_9;    // 是否锁定摇杆
  public readonly lowPowerAlertPercentage: T_2_0_10; // 低电量报警百分比

  constructor(
    funTimeId: T_2_0_1,
    voiceOptions: T_2_0_2,
    currentVoice: T_2_0_3,
    finishScore: T_2_0_4,
    netVictoryScore: T_2_0_5,
    topScore: T_2_0_6,
    needSwapSide: T_2_0_7,
    maskDisplayTime: T_2_0_8,
    isJoystickLocked: T_2_0_9,
    lowPowerAlertPercentage: T_2_0_10
  ) {
    this.funTimeId               = funTimeId;
    this.voiceOptions            = voiceOptions;
    this.currentVoice            = currentVoice;
    this.finishScore             = finishScore;
    this.netVictoryScore         = netVictoryScore;
    this.topScore                = topScore;
    this.needSwapSide            = needSwapSide;
    this.maskDisplayTime         = maskDisplayTime;
    this.isJoystickLocked        = isJoystickLocked;
    this.lowPowerAlertPercentage = lowPowerAlertPercentage;
  }

  // 静态工厂：生成默认的趣味时间设置
  public static createInitialFunTime(funTimeId: string): T_2_0_0 {
    return new T_2_0_0(
      new T_2_0_1(funTimeId),
      new T_2_0_2(["USF1", "SPF1", "USM1", "SPM1"]), // 默认语音选项
      new T_2_0_3("USF1"),                           // 默认当前语音
      new T_2_0_4(9),                               // 默认 9 分结束
      new T_2_0_5(1),                                // 默认净胜 1 分
      new T_2_0_6(0),                                // 默认封顶分,暂不使用
      new T_2_0_7(false),                            // 默认不换边
      new T_2_0_8(3),                                // 默认遮罩层显示 3
      new T_2_0_9(false),                            // 默认不锁定摇杆
      new T_2_0_10(15)                               // 默认低电量报警阈值 15%
    );
  }

  /**
   * updateFunTimeSettings：批量更新趣味时间设置（保持旧实现）
   * —— 返回新的聚合根实例以维持不可变
   */
  public updateFunTimeSettings(
    voiceOptions: string[],
    currentVoice: string,
    finishScore: number,
    netVictoryScore: number,
    topScore: number,
    needSwapSide: boolean,
    maskDisplayTime: number,
    isJoystickLocked: boolean,
    lowPowerAlertPercentage: number
  ): T_2_0_0 {
    return new T_2_0_0(
      this.funTimeId,                              // funTimeId 不变
      new T_2_0_2(voiceOptions),
      new T_2_0_3(currentVoice),
      new T_2_0_4(finishScore),
      new T_2_0_5(netVictoryScore),
      new T_2_0_6(topScore),
      new T_2_0_7(needSwapSide),
      new T_2_0_8(maskDisplayTime),
      new T_2_0_9(isJoystickLocked),
      new T_2_0_10(lowPowerAlertPercentage)
    );
  }

  // ------------------------------------------------------------------
  // ⭐ 新增：仅更新“语音选项 + 当前语音”的聚合根方法
  // ------------------------------------------------------------------
  /**
   * updateVoice：更新语音选项与当前语音
   *
   * @param newVoiceOptions - 新的语音选项数组（基础类型 string[]）
   * @param newCurrentVoice - 新的当前语音字符串（基础类型 string）
   *
   * 逻辑：
   *   ① 参数校验（非空）；
   *   ② 使用新的值对象重建 voiceOptions / currentVoice 字段；
   *   ③ 输出调试日志。
   */
  public updateVoice(newVoiceOptions: string[], newCurrentVoice: string): void {
    // ① 校验
    if (!Array.isArray(newVoiceOptions) || newVoiceOptions.length === 0) {
      throw new Error("updateVoice: newVoiceOptions 不能为空");
    }
    if (!newCurrentVoice?.trim()) {
      throw new Error("updateVoice: newCurrentVoice 不能为空");
    }

    // ② 重新封装为值对象并赋值
    this.voiceOptions = new T_2_0_2(newVoiceOptions);
    this.currentVoice = new T_2_0_3(newCurrentVoice);

    // ③ 调试日志
    console.log(
      `[T_2_0_0] funTimeId=${this.funTimeId.value} -> ` +
      `voiceOptions 已更新 (${newVoiceOptions.length} 条), currentVoice="${newCurrentVoice}"`
    );
  }
}

// ------------------- T_2_0_0.ts 结束 -------------------
