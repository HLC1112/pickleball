// FILE: C:/sources/pickleball_ts/my-vue3-uniapp/src/U9_domain/U9_1_services/P_6_D_2.ts
import type { S_1_0_X } from "../../U11_cache/S_1_0_X";
import { T_1_0_0 } from "../U9_2_aggregates/T_1_0_0";
import { T_2_0_0 } from "../U9_2_aggregates/T_2_0_0";
import { S3_T_1_0_0 } from "../U9_2_aggregates/methods/S3_T_1_0_0";
import { E_1_16 } from "../U9_5_events/E_1_16";
import { E_1_17 } from "../U9_5_events/E_1_17";
// 导入设置 DTO
import type { FunTimeSettingsDTO } from '../../U13_dto/P_6_DTO.js';

/**
 * 领域服务：P_6_D_2
 * 功能：保存（更新）趣味时间设置
 */
export class P_6_D_2 {
  private repository: S_1_0_X;

  constructor(repository: S_1_0_X) {
    this.repository = repository;
  }

  /**
   * 领域服务方法：保存趣味时间设置
   * 方法现在接收一个 FunTimeSettingsDTO 对象
   * @param dto - 包含所有设置信息的 DTO 对象
   * @returns E_1_16 或 E_1_17
   */
  async saveFunTimeSettings(dto: FunTimeSettingsDTO): Promise<E_1_16 | E_1_17> {
    try {
      // 从 DTO 中解构所有需要的变量
      const {
        userId,
        voiceOptions,
        currentVoice,
        finishScore,
        netVictoryScore,
        topScore,
        needSwapSide,
        maskDisplayTime,
        isJoystickLocked,
        lowPowerAlertPercentage
      } = dto;

      // 1. 通过仓储获取聚合根
      let funTime = await this.repository.getAggregate(userId, T_2_0_0);
      
      // 2. 如果不存在，先创建一个初始聚合根
      if (!funTime) {
        funTime = T_2_0_0.createInitialFunTime(userId);
      }

      // 3. 调用聚合根的更新方法
      funTime = funTime.updateFunTimeSettings(
        voiceOptions,
        currentVoice,
        finishScore,
        netVictoryScore,
        topScore,
        needSwapSide,
        maskDisplayTime,
        isJoystickLocked,
        lowPowerAlertPercentage
      );

      // 4. 保存（或更新）聚合根到仓储
      await this.repository.saveAggregate(funTime);
	  
      // 4. 【关键逻辑】检查并同步更新正在进行的比赛
      try {
        const match = await this.repository.getAggregate(userId, T_1_0_0);
      
        if (match && match.t_1_0_2.value !== 'F') {
          console.log(`[P_6_D_2] 检测到正在进行的比赛 (ID: ${match.t_1_0_1.value})，将使用静态方法同步其设置...`);
          const updatedMatch = S3_T_1_0_0.updateMatchRulesFromFunTime(match, funTime);
          await this.repository.saveAggregate(updatedMatch);
          console.log("[P_6_D_2] 正在进行的比赛设置已同步！");
        }
      } catch (e: any) {
          console.error("[P_6_D_2] 同步更新正在进行的比赛时发生错误:", e.message);
      }

      // 5. 组装成功事件并返回
      return new E_1_16(
        funTime.funTimeId.value,
        funTime.voiceOptions.value,
        funTime.currentVoice.value,
        funTime.finishScore.value,
        funTime.netVictoryScore.value,
        funTime.topScore.value,
        funTime.needSwapSide.value,
        funTime.maskDisplayTime.value,
        funTime.isJoystickLocked.value,
        funTime.lowPowerAlertPercentage.value
      );
    } catch (error: any) {
      // 异常时返回失败事件
      return new E_1_17("保存趣味时间设置失败：" + error?.message);
    }
  }
}
