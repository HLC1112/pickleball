// 文件路径: D:/greenbloo/now_program/my-vue3-uniapp/src/U9_domain/U9_1_services/P_3_D_3.ts

import type { S_1_0 }           from "../../U11_cache/S_1_0.js";              // 仓储接口
import { T_3_0_0 }              from "../U9_2_aggregates/T_3_0_0.js";        // 聚合根
import { P_3_V_3_S }            from "../U9_5_events/P_3/P_3_V_3_S.js";      // 成功事件
import { P_3_V_3_F }            from "../U9_5_events/P_3/P_3_V_3_F.js";      // 失败事件
import { S_1_0_X } from "../../U11_cache/S_1_0_X.js";

/**
 * P_3_D_3 : 更新队伍设备设置聚合根
 *
 * 业务流程：
 * 1. 从仓储获取聚合根；若不存在则调用静态方法新建并保存。
 * 2. 调用聚合根 updateSettings() 方法，传入前端下发的队伍信息和设备信息。
 * 3. 将更新后的聚合根保存回仓储。
 * 4. 返回 P_3_V_3_S 或 P_3_V_3_F。
 */
export class P_3_D_3 {
  private repository: S_1_0_X;

  constructor(repository: S_1_0_X) {
    this.repository = repository;
  }

  /**
   * 处理方法
   * @param requestData.userId        - 用户唯一标识
   * @param requestData.team1Info     - 前端下发的队伍1信息
   * @param requestData.team2Info     - 前端下发的队伍2信息
   * @param requestData.team1Device   - 前端下发的队伍1设备信息
   * @param requestData.team2Device   - 前端下发的队伍2设备信息
   * @param requestData.currentDevice - 当前设备（不更新聚合根，仅回传）
   */
  public async handle(requestData: {
    userId: string;
    team1Info: { teamId: string; teamName: string };
    team2Info: { teamId: string; teamName: string };
    team1Device: { deviceName: string; macAddress: string };
    team2Device: { deviceName: string; macAddress: string };
    currentDevice: any;
  }): Promise<P_3_V_3_S | P_3_V_3_F> {
    const { userId, team1Info, team2Info, team1Device, team2Device, currentDevice } = requestData;
    console.log(`[P_3_D_3] handle start - userId=${userId}`);

    // 校验 userId
    if (!userId) {
      console.error(`[P_3_D_3] handle error - userId is empty`);
      return new P_3_V_3_F("更新失败：userId 不能为空");
    }

    let aggregate: T_3_0_0 | null = null;

    // 1️⃣ 尝试从仓储加载聚合根
    try {
      console.log(`[P_3_D_3] loading aggregate for userId=${userId}`);
      aggregate = await this.repository.getAggregate<T_3_0_0>(userId, T_3_0_0);
      console.log(`[P_3_D_3] repository.getAggregate returned`, aggregate);
    } catch (err) {
      console.error(`[P_3_D_3] error loading aggregate`, err);
      return new P_3_V_3_F(`加载聚合根失败：${(err as Error).message}`);
    }

    // 2️⃣ 若聚合根不存在，则新建并持久化
    if (!aggregate) {
      console.log(`[P_3_D_3] aggregate not found, creating default`);
      try {
        aggregate = T_3_0_0.initialize(userId);
        console.log(`[P_3_D_3] default aggregate created`, aggregate);
        await this.repository.saveAggregate(aggregate);
        console.log(`[P_3_D_3] aggregate saved to repository`);
      } catch (err) {
        console.error(`[P_3_D_3] error creating or saving aggregate`, err);
        return new P_3_V_3_F(`创建或保存聚合根失败：${(err as Error).message}`);
      }
    }

    // 3️⃣ 调用聚合根方法更新设置
    try {
      console.log(`[P_3_D_3] updating aggregate settings`, {
        team1Info,
        team2Info,
        team1Device,
        team2Device
      });
      aggregate.updateSettings({ team1Info, team2Info, team1Device, team2Device });
      console.log(`[P_3_D_3] updateSettings applied`);
    } catch (err) {
      console.error(`[P_3_D_3] error updating aggregate settings`, err);
      return new P_3_V_3_F(`更新聚合根失败：${(err as Error).message}`);
    }

    // 4️⃣ 持久化更新后的聚合根
    try {
      await this.repository.saveAggregate(aggregate);
      console.log(`[P_3_D_3] aggregate saved after update`);
    } catch (err) {
      console.error(`[P_3_D_3] error saving updated aggregate`, err);
      return new P_3_V_3_F(`保存聚合根失败：${(err as Error).message}`);
    }

    // 5️⃣ 返回成功事件，携带前端下发的所有字段（含 currentDevice 以便前端展示或继续处理）
    console.log(`[P_3_D_3] handle success - emitting P_3_V_3_S`);
    return new P_3_V_3_S(
      userId,
      team1Info,
      team2Info,
      team1Device,
      team2Device,
      currentDevice
    );
  }
}
