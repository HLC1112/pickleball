// ------------------- P_7_D_5.ts (已使用 DTO 重构) -------------------
/**
 * P_7_D_5 : “设置当前语音” 领域服务  
 */

import type { S_1_0 } from "../../U11_cache/S_1_0.js";
import { T_1_0_0 } from "../U9_2_aggregates/T_1_0_0.js";
import { T_2_0_0 } from "../U9_2_aggregates/T_2_0_0.js";
import { S7_T_1_0_0 } from "../U9_2_aggregates/methods/S7_T_1_0_0.js";
import { E_1_23 } from "../U9_5_events/E_1_23.js";
import { E_1_24 } from "../U9_5_events/E_1_24.js";
// ⭐【关键改动】导入游戏行为 DTO
import type { UpdateVoiceDTO } from '../../U13_dto/P_7_DTO.js';

export class P_7_D_5 {
  private repository: S_1_0;

  constructor(repository: S_1_0) {
    this.repository = repository;
  }

  /**
   * handle：设置当前语音
   * ⭐【关键改动】方法现在接收一个 UpdateVoiceDTO 对象作为参数
   * @param dto - 包含设置语音所需所有信息的 DTO 对象
   */
  public async handle(dto: UpdateVoiceDTO): Promise<E_1_23 | E_1_24> {
    const { userId, newVoice } = dto;
    /* ---------- 1️⃣ 参数校验 ---------- */
    if (!userId?.trim()) {
      const msg = "缺少 userId 参数";
      console.error(`[P_7_D_5] ${msg}`);
      return new E_1_24(msg);
    }
    if (!newVoice?.trim()) {
      const msg = "缺少 newVoice 参数";
      console.error(`[P_7_D_5] ${msg}`);
      return new E_1_24(msg);
    }
    const matchId = userId;
    console.log(`[P_7_D_5] 设置当前语音开始 -> matchId=${matchId}, newVoice="${newVoice}"`);

    /* ---------- 2️⃣ 加载比赛聚合根 ---------- */
    let match: T_1_0_0 | null = null;
    try {
      match = await this.repository.getAggregate(matchId, T_1_0_0);
      console.log(`[P_7_D_5] 加载比赛聚合根:`, match);
    } catch (err: any) {
      const msg = `加载比赛聚合根失败: ${err?.message || err}`;
      console.error(`[P_7_D_5] ${msg}`);
      return new E_1_24(msg);
    }
    if (!match) {
      const msg = `未找到比赛数据 matchId=${matchId}`;
      console.warn(`[P_7_D_5] ${msg}`);
      return new E_1_24(msg);
    }

    /* ---------- 2‑b️⃣ 加载/初始化 趣味时间聚合根 ---------- */
    let funTime: T_2_0_0 | null = null;
    try {
      funTime = await this.repository.getAggregate(matchId, T_2_0_0);
      if (!funTime) {
        // 若不存在，则创建默认值以保证两侧数据统一
        funTime = T_2_0_0.createInitialFunTime(matchId);
        console.log(`[P_7_D_5] 未找到趣味时间聚合根, 已创建默认实例`);
      }
    } catch (err: any) {
      const msg = `加载趣味时间聚合根失败: ${err?.message || err}`;
      console.error(`[P_7_D_5] ${msg}`);
      return new E_1_24(msg);
    }

    /* ---------- 3️⃣ 同步更新两个聚合根中的语音 ---------- */
    try {
      // 3‑1 比赛聚合根
      S7_T_1_0_0.updateCurrentVoice(match, newVoice);

      // 3‑2 趣味时间聚合根
      const mergedOptions = funTime.voiceOptions.value.includes(newVoice)
        ? [...funTime.voiceOptions.value]
        : [...funTime.voiceOptions.value, newVoice];
      funTime.updateVoice(mergedOptions, newVoice);

      console.log(`[P_7_D_5] 比赛/趣味时间聚合根语音已更新`);
    } catch (err: any) {
      const msg = `更新语音失败: ${err?.message || err}`;
      console.error(`[P_7_D_5] ${msg}`);
      return new E_1_24(msg);
    }

    /* ---------- 4️⃣ 保存两个聚合根 ---------- */
    try {
      await this.repository.saveAggregate(match);
      await this.repository.saveAggregate(funTime);
      console.log(`[P_7_D_5] 比赛聚合根 & 趣味时间聚合根 已保存`);
    } catch (err: any) {
      const msg = `保存聚合根失败: ${err?.message || err}`;
      console.error(`[P_7_D_5] ${msg}`);
      return new E_1_24(msg);
    }

    /* ---------- 5️⃣ 构造成功事件 ---------- */
    const success = new E_1_23(
      match.t_1_0_8.value,     // currentVoice
      funTime.voiceOptions.value  // voiceOptions（来自趣味时间聚合根）
    );
    console.log(`[P_7_D_5] 设置当前语音成功 -> currentVoice="${success.currentVoice}"`);
    return success;
  }
}
