// ------------------- S6_T_1_0_0.ts 开始 -------------------
import { T_1_0_0 }   from "../T_1_0_0.js";
import { T_1_0_2 }   from "../../U9_4_value-objects/T_1_0_2.js";
import { T_1_0_3 }   from "../../U9_4_value-objects/T_1_0_3.js";
import { T_1_0_4 }   from "../../U9_4_value-objects/T_1_0_4.js";
import { T_1_0_5 }   from "../../U9_4_value-objects/T_1_0_5.js";
import { T_1_0_6 }   from "../../U9_4_value-objects/T_1_0_6.js";
import { T_1_0_7 }   from "../../U9_4_value-objects/T_1_0_7.js";
import { T_1_0_9 }   from "../../U9_4_value-objects/T_1_0_9.js";
import { T_1_0_10 }  from "../../U9_4_value-objects/T_1_0_10.js";
import { T_1_0_11 }  from "../../U9_4_value-objects/T_1_0_11.js";
import { T_1_0_12 }  from "../../U9_4_value-objects/T_1_0_12.js";
import { T_1_0_13 }  from "../../U9_4_value-objects/T_1_0_13.js";
import { T_1_0_14 }  from "../../U9_4_value-objects/T_1_0_14.js";
import { T_1_0_15 }  from "../../U9_4_value-objects/T_1_0_15.js";
import { T_1_0_18 }  from "../../U9_4_value-objects/T_1_0_18.js";
import { T_1_0_17 }  from "../../U9_4_value-objects/T_1_0_17.js";

/**
 * S6_T_1_0_0: “撤销上一条比分” 聚合根方法类
 *
 * 采用链式快照实现回退。
 * 若已无可回退的有效快照，则返回 false 并保持比赛状态不变，避免出现 undefined。
 */
export class S6_T_1_0_0 {
  /**
   * undoLastScore: 撤销操作 —— 将比赛回退到上一关键状态
   * @param match 当前比赛聚合根实例
   * @returns 回退成功返回 true；若无可回退快照返回 false
   */
  static undoLastScore(match: T_1_0_0): boolean {
    /** 当前栈顶快照（最新一次 saveState 记录） */
    const snapshot: T_1_0_13 | null = match.t_1_0_13;

    /** ① 没有快照：直接返回 false */
    if (snapshot === null) {
      console.warn(`【undoLastScore】matchId=${match.t_1_0_1.value} -> 无可回溯的快照`);
      return false;
    }

    /**
     * ② snapshot.previous 为空 ⇒ 说明这次撤销将落到“基线快照”
     *    该基线只保存了 previous=null，用于占位，不包含有效比赛数据，
     *    若继续应用它会把比赛字段都变成 undefined。
     *    这种情况下直接返回 false，并 **不** 弹栈。
     */
    if (snapshot.previous === null) {
      console.warn(`【undoLastScore】matchId=${match.t_1_0_1.value} -> 已回退到最早状态，无法再撤销`);
      return false;
    }

    /** ③ 使用有效快照数据恢复比赛字段 */
    match.t_1_0_2  = new T_1_0_2(snapshot.status);
    match.t_1_0_12 = new T_1_0_12(snapshot.gameEvent);
    match.t_1_0_3  = new T_1_0_3(snapshot.score1);
    match.t_1_0_4  = new T_1_0_4(snapshot.score2);
    match.t_1_0_6  = new T_1_0_6(snapshot.curServerId);
    match.t_1_0_7  = new T_1_0_7(snapshot.curServerTeam);
    match.t_1_0_9  = new T_1_0_9(snapshot.currentServeNumber);
    match.t_1_0_10 = new T_1_0_10(snapshot.r1);
    match.t_1_0_11 = new T_1_0_11(snapshot.r2);
    match.t_1_0_5  = new T_1_0_5(snapshot.inputSequence);

    /** ④ 弹栈：丢弃已应用的快照 */
    match.t_1_0_13 = snapshot.previous;

    /** ⑤ 若比赛允许换边，则在回退后根据当前分数重置已换边标记 */
    if (match.t_1_0_17.value) {
      const playTo = match.t_1_0_14.value > 0 ? match.t_1_0_14.value : 21;
      const threshold = Math.floor(playTo / 2);
      const s1 = match.t_1_0_3.value;
      const s2 = match.t_1_0_4.value;

      // 若双方分数均小于阈值，重置已经换边标记
      if (match.t_1_0_18.value && s1 < threshold && s2 < threshold) {
        match.t_1_0_18 = new T_1_0_18(false);
        console.log(`【undoLastScore】matchId=${match.t_1_0_1.value} -> 分数回退低于阈值(${threshold})，重置换边标记`);
      }
    }

    /** ⑥ 日志调试输出 */
    console.log(
      `【undoLastScore】matchId=${match.t_1_0_1.value} -> 回溯成功, ` +
      `score1=${match.t_1_0_3.value}, score2=${match.t_1_0_4.value}, event=${match.t_1_0_12.value}`
    );

    /** ⑦ 返回成功 */
    return true;
  }
}
// ------------------- S6_T_1_0_0.ts 结束 -------------------
