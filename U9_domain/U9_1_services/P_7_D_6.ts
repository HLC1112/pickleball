// FILE: src/U9_domain/U9_1_services/P_7_D_6.ts
/**
 * @file P_7_D_6.ts -> Help Request Logic (Corrected V2)
 * @description “拍击按钮”/请求帮助事件的领域服务。
 */

import type { S_1_0 } from "../../U11_cache/S_1_0.js";
import { T_1_0_0 } from "../U9_2_aggregates/T_1_0_0.js";
import { E_1_25 } from "../U9_5_events/E_1_25.js";
import { E_1_26 } from "../U9_5_events/E_1_26.js";
import type { HandleRacketPressDTO } from '../../U13_dto/P_7_DTO.js';
import { useP_7_store_3Store } from '@/U4_stores/Y_7'; // 引入Store来获取helpState

export class P_7_D_6 {
    private repository: S_1_0;
    private gameStateStore = useP_7_store_3Store();

    constructor(repository: S_1_0) {
        this.repository = repository;
    }

    public async handle(dto: HandleRacketPressDTO): Promise<E_1_25 | E_1_26> {
        const { userId } = dto;
        if (!userId?.trim()) return new E_1_26("缺少 userId 参数");
        
        let match: T_1_0_0 | null;
        try {
            match = await this.repository.getAggregate(userId, T_1_0_0);
        } catch (err: any) {
            return new E_1_26(`加载比赛失败: ${err?.message || err}`);
        }
        if (!match) return new E_1_26(`未找到比赛数据`);

        const audioSequence = this.generateAudioSequence(match);
        
        return new E_1_25(audioSequence);
    }

    private generateAudioSequence(match: T_1_0_0): string[] {
        const { currentVoice, InputSequence, helpState } = this.gameStateStore;
        const basePath = `static/audio/${currentVoice}/`;

        // 规则 #2 & #4
        if (InputSequence.length <= 1) {
             return [`${basePath}servingteam.mp3`, `${basePath}pleasepress.mp3`];
        }
        
        // 规则 #7
        if (helpState === 0) { // a. 播报分数
            this.gameStateStore.updateGameState({ helpState: 1 });
            const { score1, score2, serveNumer, ServingTeam } = this.gameStateStore;
            const servingScore = ServingTeam === 'A' ? score1 : score2;
            const receivingScore = ServingTeam === 'A' ? score2 : score1;
            
            let clips = [`${basePath}thescoreis.mp3`];
            clips.push(...this.getScoreAudioClips(servingScore, basePath));
            clips.push(...this.getScoreAudioClips(receivingScore, basePath));
            clips.push(...this.getScoreAudioClips(serveNumer, basePath));
            return clips;
        } else { // b. 播报站位
            this.gameStateStore.updateGameState({ helpState: 0 });
            const { curServer, r1, r2, ServingTeam } = this.gameStateStore;
            const teamAudio = `${basePath}${ServingTeam === 'A' ? 'teama' : 'teamb'}.mp3`;
            const playerAudio = (curServer === 1 || curServer === 3) ? `${basePath}bandedplayer.mp3` : `${basePath}nonbandedplayer.mp3`;
            const sideAudio = (curServer === Number(r1) || curServer === Number(r2)) ? `${basePath}rightside.mp3` : `${basePath}leftside.mp3`;
            return [teamAudio, playerAudio, `${basePath}servingfrom.mp3`, sideAudio];
        }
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
