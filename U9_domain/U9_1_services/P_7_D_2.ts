// U9_domain/U9_1_services/P_7_D_2.ts (已加固)
// 【修复】将仓储类型从 S_1_0 修正为 S_1_0_X
import type { S_1_0_X } from "../../U11_cache/S_1_0_X.js";
import { T_1_0_0 } from "../U9_2_aggregates/T_1_0_0.js";
import { S1_T_1_0_0 } from "../U9_2_aggregates/methods/S1_T_1_0_0.js";
import { E_1_21 } from "../U9_5_events/E_1_21.js";
import { E_1_22 } from "../U9_5_events/E_1_22.js";
import type { RecordWinDTO } from '../../U13_dto/P_7_DTO.js';

export class P_7_D_2 {
    // 【修复】将仓储类型从 S_1_0 修正为 S_1_0_X
    private repository: S_1_0_X;
    constructor(repository: S_1_0_X) { this.repository = repository; }
    public async handle(dto: RecordWinDTO): Promise<E_1_21 | E_1_22> {
    const { userId, methodCode } = dto;
    const matchId = userId;
    console.log(`P_7_D_2: 开始处理队伍获胜事件，methodCode=${methodCode}，matchId=${matchId}`);
    if (!userId || userId.trim() === "") { return new E_1_22("userId为空，无法处理请求。"); }
    let match: T_1_0_0 | null;
    try {
      match = await this.repository.getAggregate(matchId, T_1_0_0);
      if (!match) { return new E_1_22(`未找到 matchId=${matchId} 对应的比赛。`); }
    } catch (err: any) { return new E_1_22(`加载比赛聚合根失败：${err?.message || err}`); }

    if (match.t_1_0_5.value.length === 0) {
      console.log("[P_7_D_2] 检测到首次发球...");
      S1_T_1_0_0.handleFirstServe(match, methodCode);
    } else {
      try {
        switch (methodCode) {
          case "DSH_RECORD_WIN_P1": S1_T_1_0_0.recordWinTeam1(match); break;
          case "DSH_RECORD_WIN_P2": S1_T_1_0_0.recordWinTeam2(match); break;
          default: return new E_1_22(`未知的methodCode：${methodCode}`);
        }
      } catch (err: any) { return new E_1_22(`聚合根方法执行失败：${err?.message || err}`); }
    }

    try {
      await this.repository.saveAggregate(match);
    } catch (err: any) { return new E_1_22(`保存比赛失败：${err?.message || err}`); }

    const currentVoice = match.t_1_0_8.value || "default";
    const basePath = `static/audio/${currentVoice}/`;
    const audioSequence = this.generateAudioForEvent(match, basePath);
    const serveNumer = match.t_1_0_9.value === 0 ? 1 : match.t_1_0_9.value;
    const evt = new E_1_21(
      match.t_1_0_1.value, match.t_1_0_2.value, match.t_1_0_12.value,
      match.t_1_0_3.value, match.t_1_0_4.value, match.t_1_0_5.value,
      serveNumer, match.t_1_0_6.value, match.t_1_0_7.value,
      match.t_1_0_10.value.toString(), match.t_1_0_11.value.toString(),
      audioSequence, match.t_1_0_14.value
    );
    console.log(`P_7_D_2: 处理完成，matchId=${matchId}`);
    return evt;
  }
  private generateAudioForEvent(match: T_1_0_0, basePath: string): string[] {
        console.log(`【日志】[音频生成] 开始为事件 '${match.t_1_0_12.value}' 生成音频序列...`);
        const clips: string[] = [];
        const gameEvent = match.t_1_0_12.value;
        const score1 = match.t_1_0_3.value;
        const score2 = match.t_1_0_4.value;
        const serveNumer = match.t_1_0_9.value === 0 ? 1 : match.t_1_0_9.value;
        const servingTeamIs1 = match.t_1_0_7.value === 1;
        const servingScore = servingTeamIs1 ? score1 : score2;
        const receivingScore = servingTeamIs1 ? score2 : score1;
        console.log(`【日志】[音频生成] 当前分数状态: 发球方(队伍${match.t_1_0_7.value})分数=${servingScore}, 接球方分数=${receivingScore}, 发球数=${serveNumer}`);
        if (gameEvent === "FIRST_SERVE") {
            const serveTeamName = servingTeamIs1 ? this.formatTeamAudioName(match.t_0_1_0?.t_0_1_3.value) : this.formatTeamAudioName(match.t_0_2_0?.t_0_2_3.value);
            clips.push(`${basePath}${serveTeamName}.mp3`, `${basePath}serving.mp3`);
            clips.push(...this.getScoreAudioClips(0, basePath), ...this.getScoreAudioClips(0, basePath), ...this.getScoreAudioClips(2, basePath));
            console.log(`【日志】[音频生成] 完成。事件: FIRST_SERVE, 最终序列:`, JSON.stringify(clips));
            return clips;
        }
        switch (gameEvent) {
            case "POINT_TEAM1": case "POINT_TEAM2": clips.push(`${basePath}point.mp3`); break;
            case "SIDEOUT_TEAM1": case "SIDEOUT_TEAM2": clips.push(`${basePath}sideout.mp3`); break;
            case "SECOND_SERVER": clips.push(`${basePath}secondserver.mp3`); break;
            case "GAME_OVER":
                const winningTeamAudio = score1 > score2 ? this.formatTeamAudioName(match.t_0_1_0?.t_0_1_3.value) : this.formatTeamAudioName(match.t_0_2_0?.t_0_2_3.value);
                clips.push(`${basePath}point.mp3`, `${basePath}game.mp3`);
                clips.push(...this.getScoreAudioClips(score1, basePath), ...this.getScoreAudioClips(score2, basePath));
                clips.push(`${basePath}${winningTeamAudio}.mp3`, `${basePath}thankyou.mp3`);
                console.log(`【日志】[音频生成] 完成。事件: GAME_OVER, 最终序列:`, JSON.stringify(clips));
                return clips;
            case "CHANGE_ENDS": clips.push(`${basePath}point.mp3`); break;
        }
        clips.push(...this.getScoreAudioClips(servingScore, basePath));
        clips.push(...this.getScoreAudioClips(receivingScore, basePath));
        clips.push(...this.getScoreAudioClips(serveNumer, basePath));
        if (gameEvent === "CHANGE_ENDS") { clips.push(`${basePath}changeends.mp3`, `${basePath}timeout.mp3`); }
        console.log(`【日志】[音频生成] 完成。事件: ${gameEvent}, 最终序列:`, JSON.stringify(clips));
        return clips;
    }
    private getScoreAudioClips(score: number, basePath: string): string[] {
        if (score <= 20) return [`${basePath}n${score}.mp3`];
        if (score < 50) { const tens = Math.floor(score / 10) * 10; const ones = score % 10; const arr = [`${basePath}n${tens}.mp3`]; if (ones > 0) arr.push(`${basePath}n${ones}.mp3`); return arr; }
        return [];
    }
    private formatTeamAudioName(teamName?: string): string {
        if (!teamName) return "unknownteam"; const t = teamName.toLowerCase().replace(/\s+/g, ""); switch (t) { case "teamone": return "team1"; case "teamtwo": return "team2"; default: return t; }
    }
}