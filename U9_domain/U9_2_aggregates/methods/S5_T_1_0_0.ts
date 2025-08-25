// ------------------- S5_T_1_0_0.ts 开始 -------------------
/**
 * S5_T_1_0_0: 聚合根方法 - 创建/初始化默认比赛聚合根 T_1_0_0 实例
 *
 * 根据用户ID及趣味时间聚合根 T_2_0_0 实例生成默认比赛聚合根 T_1_0_0 实例，
 * 并将 T_2_0_0 的部分数据赋值给比赛的字段上。
 */

import { T_1_0_0 } from "../T_1_0_0.js";
import type { T_2_0_0 } from "../T_2_0_0.js";
// 下面导入队伍实体（如果 T_1_0_0 构造函数内部调用了它们，则需保持一致）
// import { T_0_1_0 } from "../../U9_3_entities/T_0_1_0.js";
// import { T_0_2_0 } from "../../U9_3_entities/T_0_2_0.jss";

export class S5_T_1_0_0 {
  /**
   * 创建默认比赛聚合根实例
   * @param userId 用户ID，用于生成默认比赛ID
   * @param t2 趣味时间聚合根实例，用于初始化部分比赛数据
   * @returns 返回默认比赛聚合根 T_1_0_0 实例
   */
  static createDefaultMatch(userId: string, t2: T_2_0_0): T_1_0_0 {
    // 生成比赛ID：格式为 userId
    const matchId = userId;
    // 创建默认队伍数据
    const team1 = S5_T_1_0_0.createDefaultTeam1();
    const team2 = S5_T_1_0_0.createDefaultTeam2();

    // 构造 T_1_0_0 实例，参数顺序必须与 T_1_0_0 构造函数一致
    const match = new T_1_0_0(
      matchId,              // t_1_0_1: 比赛ID
      "N",                  // t_1_0_2: 比赛状态，默认 "N"
      0,                    // t_1_0_3: 选手1得分 0
      0,                    // t_1_0_4: 选手2得分 0
      "",                   // t_1_0_5: 当前输入次序 空字符串
      0,                    // t_1_0_6: 当前发球队员ID 默认 0
      0,                    // t_1_0_7: 当前发球方队伍 默认 0
      t2.currentVoice.value,      // t_1_0_8: 当前语音，从 t2.currentVoice 获取
      0,                    // t_1_0_9: 当前发球次数 默认 0
      2,                    // t_1_0_10: 队伍1右侧队员ID 默认 2
      4,                    // t_1_0_11: 队伍2右侧队员ID 默认 4
      "",                   // t_1_0_12: 比赛事件 默认空字符串
      null,                 // t_1_0_13: 回溯快照栈 默认 null
      t2.finishScore.value,       // t_1_0_14: play to，从 t2.finishScore 获取
      t2.netVictoryScore.value,   // t_1_0_15: win by，从 t2.netVictoryScore 获取
      t2.voiceOptions.value,      // t_1_0_16: 语音选项，从 t2.voiceOptions 获取
      t2.needSwapSide.value,      // t_1_0_17: 是否换边，从 t2.needSwapSide 获取
      false,                // t_1_0_18: 是否已经换边 默认 false
      // 以下 5 参数为队伍1实体数据
      team1.teamId,         // 队伍1右侧队员ID (对应 T_0_1_1)
      team1.teamCode,       // 队伍1ID (对应 T_0_1_2)
      team1.teamName,       // 队伍1名称 (对应 T_0_1_3)
      team1.player1,        // 队伍1队员1信息 { id, name } (对应 T_0_1_4)
      team1.player2,        // 队伍1队员2信息 { id, name } (对应 T_0_1_5)
      // 以下 5 参数为队伍2实体数据
      team2.teamId,         // 队伍2右侧队员ID (对应 T_0_2_1)
      team2.teamCode,       // 队伍2ID (对应 T_0_2_2)
      team2.teamName,       // 队伍2名称 (对应 T_0_2_3)
      team2.player1,        // 队伍2队员1信息 { id, name } (对应 T_0_2_4)
      team2.player2         // 队伍2队员2信息 { id, name } (对应 T_0_2_5)
    );
    return match;
  }

  /**
   * 创建默认的队伍1数据
   * @returns 返回一个对象，包含构造队伍1实体 T_0_1_0 所需的 5 个参数
   */
  private static createDefaultTeam1(): {
    teamId: number,
    teamCode: number,
    teamName: string,
    player1: { id: number, name: string },
    player2: { id: number, name: string }
  } {
    return {
      teamId: 2,                   // 默认：队伍1右侧队员ID 为 2
      teamCode: 1,                 // 默认：队伍1ID 为 1
      teamName: "Blue Team",       // 队伍1名称： "Blue Team"
      player1: { id: 1, name: "Player One-1" },  // 队员1信息
      player2: { id: 2, name: "Player One-2" }   // 队员2信息
    };
  }

  /**
   * 创建默认的队伍2数据
   * @returns 返回一个对象，包含构造队伍2实体 T_0_2_0 所需的 5 个参数
   */
  private static createDefaultTeam2(): {
    teamId: number,
    teamCode: number,
    teamName: string,
    player1: { id: number, name: string },
    player2: { id: number, name: string }
  } {
    return {
      teamId: 4,                   // 默认：队伍2右侧队员ID 为 4
      teamCode: 2,                 // 默认：队伍2ID 为 2
      teamName: "Red Team",        // 队伍2名称： "Red Team"
      player1: { id: 3, name: "Player Two-1" },  // 队员1信息
      player2: { id: 4, name: "Player Two-2" }   // 队员2信息
    };
  }
}
// ------------------- S5_T_1_0_0.ts 结束 -------------------
