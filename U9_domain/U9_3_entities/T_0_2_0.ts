// 文件路径: D:/greenbloo/now_program/my-vue3-uniapp/src/U9_domain/U9_3_entities/T_0_2_0.ts

import { T_0_2_1 } from "../U9_4_value-objects/T_0_2_1.js";
import { T_0_2_2 } from "../U9_4_value-objects/T_0_2_2.js";
import { T_0_2_3 } from "../U9_4_value-objects/T_0_2_3.js";
import { T_0_2_4 } from "../U9_4_value-objects/T_0_2_4.js";
import { T_0_2_5 } from "../U9_4_value-objects/T_0_2_5.js";
import { T_0_2_6 } from "../U9_4_value-objects/T_0_2_6.js";
import { T_0_2_7 } from "../U9_4_value-objects/T_0_2_7.js";
import { T_0_2_8 } from "../U9_4_value-objects/T_0_2_8.js";
import { T_0_2_9 } from "../U9_4_value-objects/T_0_2_9.js";

/**
 * T_0_2_0: 队伍2实体
 * 字段说明：
 *   T_0_2_1: 队伍2右侧队员ID (number)
 *   T_0_2_2: 队伍2ID (number)
 *   T_0_2_3: 队伍2名称 (string)
 *   T_0_2_4: 队伍2队员1信息 (对象: { id: number, name: string })
 *   T_0_2_5: 队伍2队员2信息 (对象: { id: number, name: string })
 *   T_0_2_6: 队伍2设备名称 (string)
 *   T_0_2_7: 队伍2设备MAC地址 (string)
 *   T_0_2_8: 队伍2设备连接模式 (string)
 *   T_0_2_9: 队伍2信息列表 (string[])
 */
export class T_0_2_0 {
  readonly t_0_2_1: T_0_2_1;
  readonly t_0_2_2: T_0_2_2;
  readonly t_0_2_3: T_0_2_3;
  readonly t_0_2_4: T_0_2_4;
  readonly t_0_2_5: T_0_2_5;
  readonly t_0_2_6: T_0_2_6;
  readonly t_0_2_7: T_0_2_7;
  readonly t_0_2_8: T_0_2_8;
  readonly t_0_2_9: T_0_2_9;

  constructor(
    t_0_2_1: number,
    t_0_2_2: number,
    t_0_2_3: string,
    t_0_2_4: { id: number; name: string },
    t_0_2_5: { id: number; name: string },
    t_0_2_6: string,
    t_0_2_7: string,
    t_0_2_8: string,
    t_0_2_9: string[]
  ) {
    this.t_0_2_1 = new T_0_2_1(t_0_2_1);
    this.t_0_2_2 = new T_0_2_2(t_0_2_2);
    this.t_0_2_3 = new T_0_2_3(t_0_2_3);
    this.t_0_2_4 = new T_0_2_4(t_0_2_4.id, t_0_2_4.name);
    this.t_0_2_5 = new T_0_2_5(t_0_2_5.id, t_0_2_5.name);
    this.t_0_2_6 = new T_0_2_6(t_0_2_6);
    this.t_0_2_7 = new T_0_2_7(t_0_2_7);
    this.t_0_2_8 = new T_0_2_8(t_0_2_8);
    this.t_0_2_9 = new T_0_2_9(t_0_2_9);
  }

  /**
   * 静态工厂方法：生成带默认硬编码数据的 T_0_2_0 实例
   */
  public static initialize(): T_0_2_0 {
    const teamNames = [
      "Red Team", "Blue Team", "Black Team", "Pink Team", "White Team",
      "Orange Team", "Team One", "Team Two", "Team A", "Team B"
    ];

    const rightMemberId = 4;
    const teamId = 2;
    const teamName = "Red Team";
    const member1 = { id: 3, name: "Player Two-1" };
    const member2 = { id: 4, name: "Player Two-2" };
    const deviceName = "deviceName2";
    const macAddress = "AA:BB:CC:DD:EE:02";
    const connectionMode = "WIFI";

    return new T_0_2_0(
      rightMemberId,
      teamId,
      teamName,
      member1,
      member2,
      deviceName,
      macAddress,
      connectionMode,
      teamNames
    );
  }
}
