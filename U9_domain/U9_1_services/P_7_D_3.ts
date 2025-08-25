// U9_domain/U9_1_services/P_7_D_3.ts (已加固)
// 【修复】将仓储类型从 S_1_0 修正为 S_1_0_X
import type { S_1_0_X } from "../../U11_cache/S_1_0_X.js";
import { T_1_0_0 } from "../U9_2_aggregates/T_1_0_0.js";
import { T_2_0_0 } from "../U9_2_aggregates/T_2_0_0.js";
import { S3_T_1_0_0 } from "../U9_2_aggregates/methods/S3_T_1_0_0.js";
import { S4_T_1_0_0 } from "../U9_2_aggregates/methods/S4_T_1_0_0.js";
import { E_1_21 } from "../U9_5_events/E_1_21.js";
import { E_1_22 } from "../U9_5_events/E_1_22.js";
import type { ResetGameDTO } from '../../U13_dto/P_7_DTO.js';

export class P_7_D_3 {
    // 【修复】将仓储类型从 S_1_0 修正为 S_1_0_X
    private repository: S_1_0_X;
    constructor(repository: S_1_0_X) { this.repository = repository; }
    public async handle(dto: ResetGameDTO): Promise<E_1_21 | E_1_22> {
    const { userId } = dto;
    if (!userId || userId.trim() === "") { return new E_1_22("缺少 userId 参数"); }
    const matchId = userId;
    console.log(`P_7_D_3: 开始重置比赛 => matchId=${matchId}`);
    let match: T_1_0_0 | null;
    let funTime: T_2_0_0 | null;
    try {
      match = await this.repository.getAggregate(matchId, T_1_0_0);
      funTime = await this.repository.getAggregate(matchId, T_2_0_0);
      if (!match) return new E_1_22(`未找到比赛数据 matchId=${matchId}`);
      if (!funTime) return new E_1_22(`未找到用户设置数据 funTimeId=${matchId}`);
    } catch (err: any) { return new E_1_22(`加载聚合根失败: ${err?.message || err}`); }
    try {
      S4_T_1_0_0.resetScore(match);
      S3_T_1_0_0.updateMatchRulesFromFunTime(match, funTime);
    } catch (err: any) { return new E_1_22(`重置比赛或恢复设置失败: ${err?.message || err}`); }
    try {
      await this.repository.saveAggregate(match);
    } catch (err: any) { return new E_1_22(`保存比赛数据失败: ${err?.message || err}`); }
    const currentVoice = match.t_1_0_8.value || "default";
    const basePath = `static/audio/${currentVoice}/`;
    const playTo = match.t_1_0_14.value > 0 ? match.t_1_0_14.value : 21;
    const winBy = match.t_1_0_15.value > 0 ? match.t_1_0_15.value : 2;
    const changeEnds = match.t_1_0_17.value;
    const audioSequence = this.generateAudioSequence(basePath, playTo, winBy, changeEnds);
    const evt = new E_1_21(
      matchId, match.t_1_0_2.value, match.t_1_0_12.value,
      match.t_1_0_3.value, match.t_1_0_4.value, match.t_1_0_5.value,
      match.t_1_0_9.value, match.t_1_0_6.value, match.t_1_0_7.value,
      match.t_1_0_10.value.toString(), match.t_1_0_11.value.toString(),
      audioSequence, match.t_1_0_14.value
    );
    console.log(`P_7_D_3: 重置比赛成功 => matchId=${matchId}`);
    return evt;
  }
  private generateAudioSequence(basePath: string, playTo: number, winBy: number, changeEnds: boolean): string[] {
        const clips: string[] = [];
        clips.push(`${basePath}onegameto.mp3`);
        clips.push(...this.getScoreAudioClips(playTo, basePath));
        clips.push(`${basePath}winby.mp3`);
        clips.push(...this.getScoreAudioClips(winBy, basePath));
        if (changeEnds) {
            clips.push(`${basePath}changeends.mp3`);
            clips.push(...this.getScoreAudioClips(Math.floor(playTo / 2), basePath));
        }
        clips.push(`${basePath}letsroc.mp3`);
        return clips;
    }
    private getScoreAudioClips(score: number, basePath: string): string[] {
        if (score <= 20) return [`${basePath}n${score}.mp3`];
        if (score < 50) {
            const tens = Math.floor(score / 10) * 10;
            const ones = score % 10;
            const arr = [`${basePath}n${tens}.mp3`];
            if (ones > 0) arr.push(`${basePath}n${ones}.mp3`);
            return arr;
        }
        return [];
    }
}