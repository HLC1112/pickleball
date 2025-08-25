// ------------------- T_1_0_0.ts 开始 -------------------
/**
 * T_1_0_0: 比赛聚合根
 * 字段说明：
 *   t_1_0_1: 比赛ID，数据类型: string
 *   t_1_0_2: 比赛状态，数据类型: string
 *   t_1_0_3: 选手1得分，数据类型: number
 *   t_1_0_4: 选手2得分，数据类型: number
 *   t_1_0_5: 当前输入次序，数据类型: string
 *   t_1_0_6: 当前发球方队员id，数据类型: number
 *   t_1_0_7: 当前发球方队伍，数据类型: number
 *   t_1_0_8: 当前语音，数据类型: string
 *   t_1_0_9: 当前发球是第几发，数据类型: number
 *   t_1_0_10: 队伍1右侧队员ID，数据类型: number
 *   t_1_0_11: 队伍2右侧队员ID，数据类型: number
 *   t_1_0_12: 比赛事件，数据类型: string
 *   t_1_0_13: 回溯状态（链式快照栈），数据类型: T_1_0_13
 *   t_1_0_14: play to，数据类型: number
 *   t_1_0_15: win by，数据类型: number
 *   t_1_0_16: 语音选项，数据类型: string[]
 *   t_1_0_17: 是否换边，数据类型: boolean
 *   t_1_0_18: 是否已经换边，数据类型: boolean
 *
 * 实体说明：
 *   t_0_1_0: 队伍1实体
 *   t_0_2_0: 队伍2实体
 */

import { T_1_0_1 } from "../U9_4_value-objects/T_1_0_1.js";
import { T_1_0_2 } from "../U9_4_value-objects/T_1_0_2.js";
import { T_1_0_3 } from "../U9_4_value-objects/T_1_0_3.js";
import { T_1_0_4 } from "../U9_4_value-objects/T_1_0_4.js";
import { T_1_0_5 } from "../U9_4_value-objects/T_1_0_5.js";
import { T_1_0_6 } from "../U9_4_value-objects/T_1_0_6.js";
import { T_1_0_7 } from "../U9_4_value-objects/T_1_0_7.js";
import { T_1_0_8 } from "../U9_4_value-objects/T_1_0_8.js";
import { T_1_0_9 } from "../U9_4_value-objects/T_1_0_9.js";
import { T_1_0_10 } from "../U9_4_value-objects/T_1_0_10.js";
import { T_1_0_11 } from "../U9_4_value-objects/T_1_0_11.js";
import { T_1_0_12 } from "../U9_4_value-objects/T_1_0_12.js";
import { T_1_0_13 } from "../U9_4_value-objects/T_1_0_13.js";
import { T_1_0_14 } from "../U9_4_value-objects/T_1_0_14.js";
import { T_1_0_15 } from "../U9_4_value-objects/T_1_0_15.js";
import { T_1_0_16 } from "../U9_4_value-objects/T_1_0_16.js";
import { T_1_0_17 } from "../U9_4_value-objects/T_1_0_17.js";
import { T_1_0_18 } from "../U9_4_value-objects/T_1_0_18.js";

import { T_0_1_0 } from "../U9_3_entities/T_0_1_0.js";
import { T_0_2_0 } from "../U9_3_entities/T_0_2_0.js";

export class T_1_0_0 {
 t_1_0_1: T_1_0_1;
 t_1_0_2: T_1_0_2;
 t_1_0_3: T_1_0_3;
 t_1_0_4: T_1_0_4;
 t_1_0_5: T_1_0_5;
 t_1_0_6: T_1_0_6;
 t_1_0_7: T_1_0_7;
 t_1_0_8: T_1_0_8;
 t_1_0_9: T_1_0_9;
 t_1_0_10: T_1_0_10;
 t_1_0_11: T_1_0_11;
 t_1_0_12: T_1_0_12;
 t_1_0_13: T_1_0_13;
 t_1_0_14: T_1_0_14;
 t_1_0_15: T_1_0_15;
 t_1_0_16: T_1_0_16;
 t_1_0_17: T_1_0_17;
 t_1_0_18: T_1_0_18;
 t_0_1_0: T_0_1_0;
 t_0_2_0: T_0_2_0;

  /**
   * 构造函数接受基本数据类型，内部转换成相应的值对象，
   * 同时对外部不暴露值对象。
   * 新增参数 t_1_0_13 用于传入回溯状态；若传入 null，则内部初始化为 new T_1_0_13(null)
   *
   * @param t_1_0_1 比赛ID string
   * @param t_1_0_2 比赛状态 string
   * @param t_1_0_3 选手1得分 number
   * @param t_1_0_4 选手2得分 number
   * @param t_1_0_5 当前输入次序 string
   * @param t_1_0_6 当前发球方队员id number
   * @param t_1_0_7 当前发球方队伍 number
   * @param t_1_0_8 当前语音 string
   * @param t_1_0_9 当前发球是第几发 number
   * @param t_1_0_10 队伍1右侧队员ID number
   * @param t_1_0_11 队伍2右侧队员ID number
   * @param t_1_0_12 比赛事件 string
   * @param t_1_0_13 回溯状态 T_1_0_13 | null
   * @param t_1_0_14 play to number
   * @param t_1_0_15 win by number
   * @param t_1_0_16 语音选项 string[]
   * @param t_1_0_17 是否换边 boolean
   * @param t_1_0_18 是否已经换边 boolean
   * @param team1_t_0_1 队伍1右侧队员ID number
   * @param team1_t_0_2 队伍1ID number
   * @param team1_t_0_3 队伍1名称 string
   * @param team1_t_0_4 队伍1队员1信息 { id: number, name: string }
   * @param team1_t_0_5 队伍1队员2信息 { id: number, name: string }
   * @param team2_t_0_1 队伍2右侧队员ID number
   * @param team2_t_0_2 队伍2ID number
   * @param team2_t_0_3 队伍2名称 string
   * @param team2_t_0_4 队伍2队员1信息 { id: number, name: string }
   * @param team2_t_0_5 队伍2队员2信息 { id: number, name: string }
   */
  constructor(
    t_1_0_1: string,
    t_1_0_2: string,
    t_1_0_3: number,
    t_1_0_4: number,
    t_1_0_5: string,
    t_1_0_6: number,
    t_1_0_7: number,
    t_1_0_8: string,
    t_1_0_9: number,
    t_1_0_10: number,
    t_1_0_11: number,
    t_1_0_12: string,
    t_1_0_13: T_1_0_13 | null,
    t_1_0_14: number,
    t_1_0_15: number,
    t_1_0_16: string[],
    t_1_0_17: boolean,
    t_1_0_18: boolean,
    // 队伍1相关数据
    team1_t_0_1: number,
    team1_t_0_2: number,
    team1_t_0_3: string,
    team1_t_0_4: { id: number; name: string },
    team1_t_0_5: { id: number; name: string },
    // 队伍2相关数据
    team2_t_0_1: number,
    team2_t_0_2: number,
    team2_t_0_3: string,
    team2_t_0_4: { id: number; name: string },
    team2_t_0_5: { id: number; name: string }
  ) {
    this.t_1_0_1 = new T_1_0_1(t_1_0_1);
    this.t_1_0_2 = new T_1_0_2(t_1_0_2);
    this.t_1_0_3 = new T_1_0_3(t_1_0_3);
    this.t_1_0_4 = new T_1_0_4(t_1_0_4);
    this.t_1_0_5 = new T_1_0_5(t_1_0_5);
    this.t_1_0_6 = new T_1_0_6(t_1_0_6);
    this.t_1_0_7 = new T_1_0_7(t_1_0_7);
    this.t_1_0_8 = new T_1_0_8(t_1_0_8);
    this.t_1_0_9 = new T_1_0_9(t_1_0_9);
    this.t_1_0_10 = new T_1_0_10(t_1_0_10);
    this.t_1_0_11 = new T_1_0_11(t_1_0_11);
    this.t_1_0_12 = new T_1_0_12(t_1_0_12);
    this.t_1_0_13 = t_1_0_13 ? t_1_0_13 : new T_1_0_13(null);
    this.t_1_0_14 = new T_1_0_14(t_1_0_14);
    this.t_1_0_15 = new T_1_0_15(t_1_0_15);
    this.t_1_0_16 = new T_1_0_16(t_1_0_16);
    this.t_1_0_17 = new T_1_0_17(t_1_0_17);
    this.t_1_0_18 = new T_1_0_18(t_1_0_18);

    this.t_0_1_0 = new T_0_1_0(
      team1_t_0_1,
      team1_t_0_2,
      team1_t_0_3,
      team1_t_0_4,
      team1_t_0_5
    );
    this.t_0_2_0 = new T_0_2_0(
      team2_t_0_1,
      team2_t_0_2,
      team2_t_0_3,
      team2_t_0_4,
      team2_t_0_5
    );
  }
}
// ------------------- T_1_0_0.ts 结束 -------------------
