// ===================================================================
// FILE: src/U9_domain/U9_2_aggregates/methods/S1_T_1_0_0.ts (完整计分逻辑修复版)
// ===================================================================

import { T_1_0_0 } from "../T_1_0_0.js";
import { T_1_0_2 } from "../../U9_4_value-objects/T_1_0_2.js";
import { T_1_0_3 } from "../../U9_4_value-objects/T_1_0_3.js";
import { T_1_0_4 } from "../../U9_4_value-objects/T_1_0_4.js";
import { T_1_0_5 } from "../../U9_4_value-objects/T_1_0_5.js";
import { T_1_0_6 } from "../../U9_4_value-objects/T_1_0_6.js";
import { T_1_0_7 } from "../../U9_4_value-objects/T_1_0_7.js";
import { T_1_0_9 } from "../../U9_4_value-objects/T_1_0_9.js";
import { T_1_0_10 } from "../../U9_4_value-objects/T_1_0_10.js";
import { T_1_0_11 } from "../../U9_4_value-objects/T_1_0_11.js";
import { T_1_0_12 } from "../../U9_4_value-objects/T_1_0_12.js";
import { T_1_0_13 } from "../../U9_4_value-objects/T_1_0_13.js";
import { T_1_0_17 } from "../../U9_4_value-objects/T_1_0_17.js";
import { T_1_0_18 } from "../../U9_4_value-objects/T_1_0_18.js";

export class S1_T_1_0_0 {
    private static saveState(match: T_1_0_0): void {
        const snapshot = new T_1_0_13(
            match.t_1_0_2.value, match.t_1_0_12.value, match.t_1_0_3.value,
            match.t_1_0_4.value, match.t_1_0_6.value, match.t_1_0_7.value,
            match.t_1_0_9.value, match.t_1_0_10.value, match.t_1_0_11.value,
            match.t_1_0_5.value, match.t_1_0_13
        );
        match.t_1_0_13 = snapshot;
        console.log(`【日志】[保存状态] 快照已保存。序列: ${match.t_1_0_5.value}`);
    }

    private static checkGameOver(match: T_1_0_0): void {
        const s = match.t_1_0_7.value === 1 ? match.t_1_0_3.value : match.t_1_0_4.value;
        const o = match.t_1_0_7.value === 1 ? match.t_1_0_4.value : match.t_1_0_3.value;
        const maxPoints = match.t_1_0_14.value;
        const winBy = match.t_1_0_15.value;

        if (s >= maxPoints && (s - o) >= winBy) {
            match.t_1_0_2 = new T_1_0_2("F"); // F for Finished
            match.t_1_0_12 = new T_1_0_12("GAME_OVER");
            console.log(`【日志】[比赛结束] 条件满足。胜方分数=${s}, 负方分数=${o}`);
        }
    }

    private static checkChangeEnds(match: T_1_0_0): void {
        if (!match.t_1_0_17.value || match.t_1_0_18.value) return;
        
        const s = match.t_1_0_7.value === 1 ? match.t_1_0_3.value : match.t_1_0_4.value;
        const maxPoints = match.t_1_0_14.value;
        const halfway = Math.ceil(maxPoints / 2);

        if (s >= halfway && (s - 1) < halfway) {
             match.t_1_0_18 = new T_1_0_18(true);
             match.t_1_0_12 = new T_1_0_12("CHANGE_ENDS");
             console.log(`【日志】[交换场地] 条件满足。已达到换边分数 (${halfway})`);
        }
    }
    
    static handleFirstServe(match: T_1_0_0, methodCode: string): void {
        this.saveState(match);
        const servingTeam = methodCode === "DSH_RECORD_WIN_P1" ? 1 : 2;
        const rightSidePlayer = servingTeam === 1 ? match.t_1_0_10.value : match.t_1_0_11.value;

        match.t_1_0_7 = new T_1_0_7(servingTeam);
        match.t_1_0_9 = new T_1_0_9(2);
        match.t_1_0_6 = new T_1_0_6(rightSidePlayer);
        match.t_1_0_5 = new T_1_0_5(servingTeam === 1 ? 'A' : 'B');
        match.t_1_0_12 = new T_1_0_12("FIRST_SERVE");
        console.log(`【日志】[首次发球] 判定由队伍 ${servingTeam} 开始发球。发球权转为第二发球 (Serve #2)。发球员ID: ${rightSidePlayer}`);
    }

    static recordWinTeam1(match: T_1_0_0): void {
        console.log(`【日志】[A队获胜] 开始处理... 当前发球方: 队伍 ${match.t_1_0_7.value}, 当前发球数: ${match.t_1_0_9.value}`);
        if (match.t_1_0_2.value === "F") return;
        this.saveState(match);
        match.t_1_0_5 = new T_1_0_5(match.t_1_0_5.value + "A");

        if (match.t_1_0_7.value === 1) { // 规则 #6a: 发球方 (A队) 获胜
            match.t_1_0_3 = new T_1_0_3(match.t_1_0_3.value + 1);
            match.t_1_0_12 = new T_1_0_12("POINT_TEAM1");
            const oldR1 = match.t_1_0_10.value;
            match.t_1_0_10 = new T_1_0_10(3 - oldR1); // 1->2, 2->1
            console.log(`【日志】[得分] A队得分，分数变为 ${match.t_1_0_3.value}。A队球员交换位置，右侧球员变为 ${match.t_1_0_10.value}。`);
        } else { // 接发球方 (A队) 获胜
            if (match.t_1_0_9.value === 1) { // 规则 #6b: 对方 (B队) 是一发
                match.t_1_0_9 = new T_1_0_9(2);
                match.t_1_0_12 = new T_1_0_12("SECOND_SERVER");
                const oldR2 = match.t_1_0_11.value;
                match.t_1_0_6 = new T_1_0_6(7 - oldR2); // 3->4, 4->3
                console.log(`【日志】[第二发球] B队一发失误，发球权转为B队二发。新发球员ID: ${match.t_1_0_6.value}。`);
            } else { // 规则 #6c: 对方 (B队) 是二发
                match.t_1_0_9 = new T_1_0_9(1);
                match.t_1_0_7 = new T_1_0_7(1); // A队获得发球权
                match.t_1_0_12 = new T_1_0_12("SIDEOUT_TEAM2");
                match.t_1_0_6 = new T_1_0_6(match.t_1_0_10.value);
                console.log(`【日志】[换发球] B队二发失误，A队获得发球权。发球权转为A队一发。发球员ID: ${match.t_1_0_6.value}。`);
            }
        }

        this.checkGameOver(match);
        if (match.t_1_0_12.value !== "GAME_OVER") this.checkChangeEnds(match);
        if (match.t_1_0_2.value !== "F") match.t_1_0_2 = new T_1_0_2("R");
    }

    static recordWinTeam2(match: T_1_0_0): void {
        console.log(`【日志】[B队获胜] 开始处理... 当前发球方: 队伍 ${match.t_1_0_7.value}, 当前发球数: ${match.t_1_0_9.value}`);
        if (match.t_1_0_2.value === "F") return;
        this.saveState(match);
        match.t_1_0_5 = new T_1_0_5(match.t_1_0_5.value + "B");

        if (match.t_1_0_7.value === 2) { // 规则 #6a: 发球方 (B队) 获胜
            match.t_1_0_4 = new T_1_0_4(match.t_1_0_4.value + 1);
            match.t_1_0_12 = new T_1_0_12("POINT_TEAM2");
            const oldR2 = match.t_1_0_11.value;
            match.t_1_0_11 = new T_1_0_11(7 - oldR2);
            console.log(`【日志】[得分] B队得分，分数变为 ${match.t_1_0_4.value}。B队球员交换位置，右侧球员变为 ${match.t_1_0_11.value}。`);
        } else { // 接发球方 (B队) 获胜
            if (match.t_1_0_9.value === 1) { // 规则 #6b: 对方 (A队) 是一发
                match.t_1_0_9 = new T_1_0_9(2);
                match.t_1_0_12 = new T_1_0_12("SECOND_SERVER");
                const oldR1 = match.t_1_0_10.value;
                match.t_1_0_6 = new T_1_0_6(3 - oldR1);
                console.log(`【日志】[第二发球] A队一发失误，发球权转为A队二发。新发球员ID: ${match.t_1_0_6.value}。`);
            } else { // 规则 #6c: 对方 (A队) 是二发
                match.t_1_0_9 = new T_1_0_9(1);
                match.t_1_0_7 = new T_1_0_7(2);
                match.t_1_0_12 = new T_1_0_12("SIDEOUT_TEAM1");
                match.t_1_0_6 = new T_1_0_6(match.t_1_0_11.value);
                console.log(`【日志】[换发球] A队二发失误，B队获得发球权。发球权转为B队一发。发球员ID: ${match.t_1_0_6.value}。`);
            }
        }

        this.checkGameOver(match);
        if (match.t_1_0_12.value !== "GAME_OVER") this.checkChangeEnds(match);
        if (match.t_1_0_2.value !== "F") match.t_1_0_2 = new T_1_0_2("R");
    }
}