// ===================================================================
// FILE: src/U9_domain/U9_2_aggregates/methods/S2_T_1_0_0.ts
// 职责: 专门处理复杂的匹克球计分、换发球、换边和结束逻辑。
// ===================================================================
import { T_1_0_0 } from "../T_1_0_0.js";
import { T_1_0_2 } from "../../U9_4_value-objects/T_1_0_2.js";
import { T_1_0_3 } from "../../U9_4_value-objects/T_1_0_3.js";
import { T_1_0_4 } from "../../U9_4_value-objects/T_1_0_4.js";
import { T_1_0_6 } from "../../U9_4_value-objects/T_1_0_6.js";
import { T_1_0_7 } from "../../U9_4_value-objects/T_1_0_7.js";
import { T_1_0_9 } from "../../U9_4_value-objects/T_1_0_9.js";
import { T_1_0_10 } from "../../U9_4_value-objects/T_1_0_10.js";
import { T_1_0_11 } from "../../U9_4_value-objects/T_1_0_11.js";
import { T_1_0_12 } from "../../U9_4_value-objects/T_1_0_12.js";
import { S1_T_1_0_0 } from "./S1_T_1_0_0.js";

export class S2_T_1_0_0 {
    
    public static handleWin(match: T_1_0_0, winningTeamId: 1 | 2): void {
        const servingTeamId = match.t_1_0_7.value;

        if (winningTeamId === servingTeamId) {
            this.handlePoint(match, winningTeamId);
        } else {
            this.handleSideOut(match, winningTeamId);
        }

        S1_T_1_0_0.checkChangeEnds(match);
        S1_T_1_0_0.checkGameOver(match);

        if (match.t_1_0_2.value !== "F") {
            match.t_1_0_2 = new T_1_0_2("R");
        }
    }

    private static handlePoint(match: T_1_0_0, teamId: 1 | 2): void {
        if (teamId === 1) {
            match.t_1_0_3 = new T_1_0_3(match.t_1_0_3.value + 1);
            match.t_1_0_12 = new T_1_0_12("POINT_TEAM1");
            console.log(`队伍1发球得分: matchId=${match.t_1_0_1.value}`);
            const oldR1 = match.t_1_0_10.value;
            match.t_1_0_10 = new T_1_0_10(3 - oldR1);
        } else {
            match.t_1_0_4 = new T_1_0_4(match.t_1_0_4.value + 1);
            match.t_1_0_12 = new T_1_0_12("POINT_TEAM2");
            console.log(`队伍2发球得分: matchId=${match.t_1_0_1.value}`);
            const oldR2 = match.t_1_0_11.value;
            match.t_1_0_11 = new T_1_0_11(7 - oldR2);
        }
    }

    private static handleSideOut(match: T_1_0_0, newServingTeamId: 1 | 2): void {
        const currentServeNumber = match.t_1_0_9.value;
        const servingTeamId = match.t_1_0_7.value; // 当前发球方

        if (currentServeNumber === 1) {
            match.t_1_0_9 = new T_1_0_9(2);
            match.t_1_0_12 = new T_1_0_12("SECOND_SERVER");
            console.log(`一发失误 -> 第二发, matchId=${match.t_1_0_1.value}`);
            
            if (servingTeamId === 1) { // 如果是队伍1丢了一发
                const oldR1 = match.t_1_0_10.value;
                const newR1 = 3 - oldR1;
                match.t_1_0_10 = new T_1_0_10(newR1);
                match.t_1_0_6 = new T_1_0_6(newR1);
            } else { // 如果是队伍2丢了一发
                const oldR2 = match.t_1_0_11.value;
                const newR2 = 7 - oldR2;
                match.t_1_0_11 = new T_1_0_11(newR2);
                match.t_1_0_6 = new T_1_0_6(newR2);
            }
        } else {
            match.t_1_0_9 = new T_1_0_9(1);
            match.t_1_0_7 = new T_1_0_7(newServingTeamId);
            
            if (newServingTeamId === 1) {
                match.t_1_0_6 = new T_1_0_6(match.t_1_0_10.value);
                match.t_1_0_12 = new T_1_0_12("SIDEOUT_TEAM2");
                console.log(`队伍1获得发球权, score1=${match.t_1_0_3.value}`);
            } else {
                match.t_1_0_6 = new T_1_0_6(match.t_1_0_11.value);
                match.t_1_0_12 = new T_1_0_12("SIDEOUT_TEAM1");
                console.log(`队伍2获得发球权, score2=${match.t_1_0_4.value}`);
            }
        }
    }
}