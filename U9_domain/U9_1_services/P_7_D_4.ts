// U9_domain/U9_1_services/P_7_D_4.ts (已修改)
// 【修复】将仓储类型从 S_1_0 修正为 S_1_0_X
import type { S_1_0_X } from "../../U11_cache/S_1_0_X.js";
import { T_1_0_0 } from "../U9_2_aggregates/T_1_0_0.js";
import { S6_T_1_0_0 } from "../U9_2_aggregates/methods/S6_T_1_0_0.js";
import { E_1_21 } from "../U9_5_events/E_1_21.js";
import { E_1_22 } from "../U9_5_events/E_1_22.js";
import type { UndoLastScoreDTO } from '../../U13_dto/P_7_DTO.js';

export class P_7_D_4 {
    // 【修复】将仓储类型从 S_1_0 修正为 S_1_0_X
    private repository: S_1_0_X;

    constructor(repository: S_1_0_X) {
        this.repository = repository;
    }
// ... (其余 handle 方法和私有方法不变)
    public async handle(dto: UndoLastScoreDTO): Promise<E_1_21 | E_1_22> {
        const { userId } = dto;
        if (!userId?.trim()) {
            return new E_1_22("缺少 userId 参数");
        }
        const matchId = userId;
        console.log(`[P_7_D_4] 撤销上一条比分开始 -> matchId=${matchId}`);

        let match: T_1_0_0 | null;
        try {
            match = await this.repository.getAggregate(matchId, T_1_0_0);
        } catch (err: any) {
            return new E_1_22(`加载比赛聚合根失败: ${err?.message || err}`);
        }
        if (!match) {
            return new E_1_22(`未找到比赛数据 matchId=${matchId}`);
        }

        let undoOk = false;
        try {
            undoOk = S6_T_1_0_0.undoLastScore(match);
        } catch (err: any) {
            return new E_1_22(`回退过程中发生异常: ${err?.message || err}`);
        }
        if (!undoOk) {
            return new E_1_22("无可回退的快照");
        }

        try {
            await this.repository.saveAggregate(match);
        } catch (err: any) {
            return new E_1_22(`保存比赛数据失败: ${err?.message || err}`);
        }

        const currentVoice = match.t_1_0_8.value || "default";
        const basePath = `static/audio/${currentVoice}/`;
        const audioSequence = this.chooseScoreAudioFiles(match, basePath);

        const success = new E_1_21(
            matchId, match.t_1_0_2.value, match.t_1_0_12.value,
            match.t_1_0_3.value, match.t_1_0_4.value, match.t_1_0_5.value,
            match.t_1_0_9.value, match.t_1_0_6.value, match.t_1_0_7.value,
            match.t_1_0_10.value.toString(), match.t_1_0_11.value.toString(),
            audioSequence, match.t_1_0_14.value
        );

        console.log(`[P_7_D_4] 撤销成功 -> matchId=${matchId}`);
        return success;
    }

    private chooseScoreAudioFiles(match: T_1_0_0, basePath: string): string[] {
         const { t_1_0_3: score1, t_1_0_4: score2, t_1_0_9: serveNumer, t_1_0_7: servingTeamNum } = match;
         const servingScore = servingTeamNum.value === 1 ? score1.value : score2.value;
         const receivingScore = servingTeamNum.value === 1 ? score2.value : score1.value;
         const clips: string[] = [`${basePath}correction.mp3`];
         if (match.t_1_0_5.value.length === 0) {
             clips.push(`${basePath}servingteam.mp3`, `${basePath}pleasepress.mp3`);
         } else {
             clips.push(...this.getScoreAudioClips(servingScore, basePath));
             clips.push(...this.getScoreAudioClips(receivingScore, basePath));
             clips.push(...this.getScoreAudioClips(serveNumer.value, basePath));
         }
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