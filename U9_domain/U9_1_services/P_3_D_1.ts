// 文件路径: D:/greenbloo/now_program/my-vue3-uniuapp/src/U9_domain/U9_1_services/P_3_D_1.ts

import type { S_1_0 } from "../../U11_cache/S_1_0.js";              // 仓储接口
import { T_3_0_0 }  from "../U9_2_aggregates/T_3_0_0.js";           // 聚合根
import { P_3_V_1_S } from "../U9_5_events/P_3/P_3_V_1_S.js";        // 成功事件
import { P_3_V_1_F } from "../U9_5_events/P_3/P_3_V_1_F.js";        // 失败事件
import { S_1_0_X } from "../../U11_cache/S_1_0_X.js";

/**
 * P_3_D_1 : 初始化设备设置并返回队伍1列表
 *
 * 业务流程：
 * 1. 向仓储获取聚合根；若不存在则调用聚合根静态方法新建并保存。
 * 2. 调用聚合根 getTeam1List() 方法，获取 t_0_1_9（team1List）。
 * 3. 将 team1List 包装为 P_3_V_1_S 返回；若任一步骤失败，返回 P_3_V_1_F。
 */
export class P_3_D_1 {
  private repository: S_1_0_X;

  constructor(repository: S_1_0_X) {
    this.repository = repository;
  }

  /**
   * 处理方法
   * @param requestData.userId - 用户唯一标识
   * @returns P_3_V_1_S | P_3_V_1_F
   */
  public async handle(requestData: { userId: string }): Promise<P_3_V_1_S | P_3_V_1_F> {
    const { userId } = requestData;
    console.log(`[P_3_D_1] handle start - userId=${userId}`);

    if (!userId) {
      console.error(`[P_3_D_1] handle error - userId is empty`);
      return new P_3_V_1_F("初始化失败：userId 不能为空");
    }

    let aggregate: T_3_0_0 | null = null;

    // 1️⃣ 从仓储加载聚合根
    try {
      console.log(`[P_3_D_1] loading aggregate for userId=${userId}`);
      aggregate = await this.repository.getAggregate<T_3_0_0>(userId, T_3_0_0);
      console.log(`[P_3_D_1] repository.getAggregate returned`, aggregate);
    } catch (err) {
      console.error(`[P_3_D_1] error loading aggregate`, err);
      return new P_3_V_1_F(`加载聚合根失败：${(err as Error).message}`);
    }

    // 2️⃣ 不存在则新建并保存
    if (!aggregate) {
      console.log(`[P_3_D_1] aggregate not found, creating default`);
      try {
        aggregate = T_3_0_0.initialize(userId);
        console.log(`[P_3_D_1] default aggregate created`, aggregate);
        await this.repository.saveAggregate(aggregate);
        console.log(`[P_3_D_1] aggregate saved to repository`);
      } catch (err) {
        console.error(`[P_3_D_1] error creating or saving aggregate`, err);
        return new P_3_V_1_F(`创建或保存聚合根失败：${(err as Error).message}`);
      }
    }

    // 3️⃣ 从聚合根获取 team1List
    try {
      console.log(`[P_3_D_1] retrieving team1List from aggregate`);
	  const { team1List, team1Name } = aggregate.getTeam1List();
      console.log(`[P_3_D_1] team1List retrieved:`, team1List);
      return new P_3_V_1_S(team1List, team1Name);
    } catch (err) {
      console.error(`[P_3_D_1] error getting team1List`, err);
      return new P_3_V_1_F(`获取队伍1列表失败：${(err as Error).message}`);
    }
  }
}
