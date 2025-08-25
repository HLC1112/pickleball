/**
 * S4_T_1_0_0: 聚合根方法 - 重置比赛数据
 *
 * 本方法内部硬编码重置数据，设置：
 *   - 比赛状态 t_1_0_2 = "N"
 *   - 比赛事件 t_1_0_12 = ""
 *   - 选手1得分 t_1_0_3 = 0
 *   - 选手2得分 t_1_0_4 = 0
 *   - 当前输入次序 t_1_0_5 = ""
 *   - 当前发球队员ID t_1_0_6 = 0
 *   - 当前发球次数 t_1_0_9 = 2
 *   - 队伍1右侧队员ID t_1_0_10 = 2
 *   - 队伍2右侧队员ID t_1_0_11 = 4
 *
 * 附加数据（r1、r2、serveNumber）由领域服务层在发布领域事件时补充。
 */
/**
 * S4_T_1_0_0: 聚合根方法 - 重置比赛数据
 *
 * 本方法内部硬编码重置数据，设置：
 *   - 比赛状态 t_1_0_2 = "N"
 *   - 比赛事件 t_1_0_12 = ""
 *   - 选手1得分 t_1_0_3 = 0
 *   - 选手2得分 t_1_0_4 = 0
 *   - 当前输入次序 t_1_0_5 = ""
 *   - 当前发球队员ID t_1_0_6 = 0
 *   - 当前发球次数 t_1_0_9 = 2
 *   - 队伍1右侧队员ID t_1_0_10 = 2
 *   - 队伍2右侧队员ID t_1_0_11 = 4
 *
 * 附加数据（r1、r2、serveNumber）由领域服务层在发布领域事件时补充。
 */
import type { T_1_0_0 } from "../T_1_0_0.js";
import { T_1_0_2 } from "../../U9_4_value-objects/T_1_0_2.js";
import { T_1_0_3 } from "../../U9_4_value-objects/T_1_0_3.js";
import { T_1_0_4 } from "../../U9_4_value-objects/T_1_0_4.js";
import { T_1_0_5 } from "../../U9_4_value-objects/T_1_0_5.js";
import { T_1_0_6 } from "../../U9_4_value-objects/T_1_0_6.js";
import { T_1_0_9 } from "../../U9_4_value-objects/T_1_0_9.js";
import { T_1_0_10 } from "../../U9_4_value-objects/T_1_0_10.js";
import { T_1_0_11 } from "../../U9_4_value-objects/T_1_0_11.js";
import { T_1_0_12 } from "../../U9_4_value-objects/T_1_0_12.js";

export class S4_T_1_0_0 {
  /**
   * 重置比赛数据方法
   * @param match 比赛聚合根实例 T_1_0_0
   */
  static resetScore(match: T_1_0_0): void {
    // 设置比赛状态为 "N"
    match.t_1_0_2 = new T_1_0_2("N");
    // 设置比赛事件为空字符串 ""
    match.t_1_0_12 = new T_1_0_12("");
    // 设置选手1得分为 0
    match.t_1_0_3 = new T_1_0_3(0);
    // 设置选手2得分为 0
    match.t_1_0_4 = new T_1_0_4(0);
    // 设置当前输入次序为空字符串 ""
    match.t_1_0_5 = new T_1_0_5("");
    // 设置当前发球队员ID为 0
    match.t_1_0_6 = new T_1_0_6(0);
    // 设置当前发球次数为 0
    match.t_1_0_9 = new T_1_0_9(0);
    // 设置队伍1右侧队员ID为 2
    match.t_1_0_10 = new T_1_0_10(2);
    // 设置队伍2右侧队员ID为 4
    match.t_1_0_11 = new T_1_0_11(4);
  }
}
