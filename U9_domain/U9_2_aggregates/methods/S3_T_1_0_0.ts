// ===================================================================
// FILE: src/U9_domain/U9_2_aggregates/methods/S3_T_1_0_0.ts
// ===================================================================

import type { T_1_0_0 } from "../T_1_0_0.js";
import type { T_2_0_0 } from "../T_2_0_0.js";
import type { T_3_0_0 } from "../T_3_0_0.js";

import { T_1_0_8 } from "../../U9_4_value-objects/T_1_0_8.js";
import { T_1_0_14 } from "../../U9_4_value-objects/T_1_0_14.js";
import { T_1_0_15 } from "../../U9_4_value-objects/T_1_0_15.js";
import { T_1_0_16 } from "../../U9_4_value-objects/T_1_0_16.js";
import { T_1_0_17 } from "../../U9_4_value-objects/T_1_0_17.js";

export class S3_T_1_0_0 {
  /**
   * @deprecated 旧方法，逻辑不够健壮，请使用 updateMatchRulesFromFunTime
   */
  static getMatchDetail(
    match: T_1_0_0,
    t2: T_2_0_0,
    settings: T_3_0_0
  ): T_1_0_0 {
    // 调用新的、更安全的方法
    this.updateMatchRulesFromFunTime(match, t2);
    // 同步队伍实体
    match.t_0_1_0 = settings.t_0_1_0;
    match.t_0_2_0 = settings.t_0_2_0;
    return match;
  }
  
  /**
   * 从趣味时间设置更新比赛规则 (已加固)
   */
  static updateMatchRulesFromFunTime(
    match: T_1_0_0,
    funTime: T_2_0_0
  ): T_1_0_0 {
    console.log(`[S3_T_1_0_0] 正在从 FunTime 更新 Match (ID: ${match.t_1_0_1.value}) 的规则...`);
    
    // ★★★ 关键修复：增加有效性检查 ★★★
    // 只有当 funTime 中的语音设置是一个有效的、非空的字符串时，才更新比赛的语音设置
    if (funTime.currentVoice && typeof funTime.currentVoice.value === 'string' && funTime.currentVoice.value.trim() !== '') {
      match.t_1_0_8 = new T_1_0_8(funTime.currentVoice.value);
      console.log(`[S3_T_1_0_0] 比赛语音已更新为: ${match.t_1_0_8.value}`);
    } else {
      console.warn(`[S3_T_1_0_0] 从 FunTime 获取的语音设置无效，将保留比赛现有的语音设置: ${match.t_1_0_8.value}`);
    }

    // 其他设置可以正常更新
    match.t_1_0_14 = new T_1_0_14(funTime.finishScore.value);
    match.t_1_0_15 = new T_1_0_15(funTime.netVictoryScore.value);
    match.t_1_0_16 = new T_1_0_16(funTime.voiceOptions.value);
    match.t_1_0_17 = new T_1_0_17(funTime.needSwapSide.value);
    
    console.log(`[S3_T_1_0_0] 比赛 PlayTo 已更新为: ${match.t_1_0_14.value}`);

    return match;
  }
}
