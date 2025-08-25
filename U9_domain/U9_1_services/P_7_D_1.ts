/**
 * @file U9_domain/U9_1_services/P_7_D_1.ts (已加固)
 */
// 【修复】将仓储类型从 S_1_0 修正为 S_1_0_X
import type { S_1_0_X } from "../../U11_cache/S_1_0_X.js";
import { T_2_0_0 } from "../U9_2_aggregates/T_2_0_0.js";
import { T_3_0_0 } from "../U9_2_aggregates/T_3_0_0.js";
import { T_1_0_0 } from "../U9_2_aggregates/T_1_0_0.js";
import { S5_T_1_0_0 as CreateMatch } from "../U9_2_aggregates/methods/S5_T_1_0_0.js";
import { S3_T_1_0_0 as UpdateMatch } from "../U9_2_aggregates/methods/S3_T_1_0_0.js";
import { E_1_18 } from "../U9_5_events/E_1_18.js";
import { E_1_19 } from "../U9_5_events/E_1_19.js";
import type { InitializeGameDTO } from "../../U13_dto/P_7_DTO.js";

export class P_7_D_1 {
  private repository: S_1_0_X;
  constructor(repository: S_1_0_X) { this.repository = repository; }
  public async handle(dto: InitializeGameDTO): Promise<E_1_18 | E_1_19> {
    const { userId } = dto;
    if (!userId) { return new E_1_19("获取比赛信息失败：userId 不能为空"); }
    console.log(`[P_7_D_1] handle start - userId=${userId}`);
    let funTime: T_2_0_0 | null;
    try {
      funTime = await this.repository.getAggregate<T_2_0_0>(userId, T_2_0_0);
      if (!funTime) {
        funTime = T_2_0_0.createInitialFunTime(userId);
        await this.repository.saveAggregate(funTime);
      }
    } catch (err) { return new E_1_19(`加载或创建趣味时间失败：${(err as Error).message}`); }

    let settings: T_3_0_0 | null;
    try {
      settings = await this.repository.getAggregate<T_3_0_0>(userId, T_3_0_0);
      if (!settings) {
        settings = T_3_0_0.initialize(userId);
        await this.repository.saveAggregate(settings);
      }
    } catch (err) { return new E_1_19(`加载或创建设备设置失败：${(err as Error).message}`); }

    let match: T_1_0_0 | null;
    try {
      match = await this.repository.getAggregate<T_1_0_0>(userId, T_1_0_0);
      if (!match) {
        match = CreateMatch.createDefaultMatch(userId, funTime);
      }
    } catch (err) { return new E_1_19(`加载或创建比赛失败：${(err as Error).message}`); }

    try {
      match = UpdateMatch.getMatchDetail(match, funTime, settings);
      await this.repository.saveAggregate(match);
    } catch (err) { return new E_1_19(`更新或保存比赛详情失败：${(err as Error).message}`); }

    return new E_1_18(
      match.t_1_0_1.value, match.t_1_0_2.value, match.t_1_0_12.value,
      match.t_1_0_3.value, match.t_1_0_4.value, String(match.t_1_0_6.value),
      String(match.t_1_0_10.value), String(match.t_1_0_11.value), match.t_1_0_9.value,
      { teamId: match.t_0_1_0.t_0_1_2.value, teamName: match.t_0_1_0.t_0_1_3.value, player1Id: match.t_0_1_0.t_0_1_4.id, player1Name: match.t_0_1_0.t_0_1_4.name, player2Id: match.t_0_1_0.t_0_1_5.id, player2Name: match.t_0_1_0.t_0_1_5.name },
      { teamId: match.t_0_2_0.t_0_2_2.value, teamName: match.t_0_2_0.t_0_2_3.value, player1Id: match.t_0_2_0.t_0_2_4.id, player1Name: match.t_0_2_0.t_0_2_4.name, player2Id: match.t_0_2_0.t_0_2_5.id, player2Name: match.t_0_2_0.t_0_2_5.name },
      match.t_1_0_16.value, match.t_1_0_8.value, []
    );
  }
}