// src/U9_domain/U9_1_services/P_6_D_1.ts
import type { S_1_0_X } from "../../U11_cache/S_1_0_X";
import { T_2_0_0 } from "../U9_2_aggregates/T_2_0_0";
import { E_1_14 } from "../U9_5_events/E_1_14";
import { E_1_15 } from "../U9_5_events/E_1_15";

/**
 * 领域服务方法：P_6_D_1
 * 功能：处理趣味时间设置的初始化，保存并返回事件
 */
export class P_6_D_1 {
  private repository: S_1_0_X;

  constructor(repository: S_1_0_X) {
    this.repository = repository;
  }

  /**
   * 领域服务方法 P_6_D_1
   * @param userId - 用户ID
   * @returns 事件 E_1_14 或 E_1_15
   */
  async P_6_D_1(userId: string): Promise<E_1_14 | E_1_15> {
    try {
      const funTimeId = userId; // funTimeId 是通过 userId 获取的

      // 2. 通过仓储接口加载 T_2_0_0 聚合根实例（趣味时间设置）
      let funTime = await this.repository.getAggregate(funTimeId, T_2_0_0);

      // 3. 若加载结果为 null，则调用聚合根静态方法创建初始设置
      if (!funTime) {
        funTime = T_2_0_0.createInitialFunTime(funTimeId);
      }

      // 4. 保存（或更新）聚合根实例到仓储（更新缓存）
      await this.repository.saveAggregate(funTime);

      // 5. 封装成事件 E_1_14，传入新字段数据
      return new E_1_14(
        funTime.funTimeId.value,         // funTimeId
        funTime.voiceOptions.value,        // voiceOptions
        funTime.currentVoice.value,        // currentVoice
        funTime.finishScore.value,         // playTo（原 finishScore）
        funTime.netVictoryScore.value,     // winBy（原 netVictoryScore）
        funTime.topScore.value,            // capPoints（原 topScore）
        funTime.needSwapSide.value,        // changeEnds（原 needSwapSide）
        funTime.maskDisplayTime.value,     // maskInput（原 maskDisplayTime）
        funTime.isJoystickLocked.value,    // lockRoc（原 isJoystickLocked）
        funTime.lowPowerAlertPercentage.value // batteryAlarm（原 lowPowerAlertPercentage）
      );
    } catch (error) {
      // 返回错误事件 E_1_15
      return new E_1_15("初始化趣味时间失败：" + error.message);
    }
  }
}
