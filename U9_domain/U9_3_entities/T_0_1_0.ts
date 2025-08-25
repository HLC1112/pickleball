// 文件路径: D:/greenbloo/now_program/my-vue3-uniapp/src/U9_domain/U9_3_entities/T_0_1_0.ts

import { T_0_1_1 } from "../U9_4_value-objects/T_0_1_1.js";
import { T_0_1_2 } from "../U9_4_value-objects/T_0_1_2.js";
import { T_0_1_3 } from "../U9_4_value-objects/T_0_1_3.js";
import { T_0_1_4 } from "../U9_4_value-objects/T_0_1_4.js";
import { T_0_1_5 } from "../U9_4_value-objects/T_0_1_5.js";
import { T_0_1_6 } from "../U9_4_value-objects/T_0_1_6.js";
import { T_0_1_7 } from "../U9_4_value-objects/T_0_1_7.js";
import { T_0_1_8 } from "../U9_4_value-objects/T_0_1_8.js";
import { T_0_1_9 } from "../U9_4_value-objects/T_0_1_9.js";

/**
 * T_0_1_0: 队伍1实体
 * 字段说明：
 *   T_0_1_1: 队伍1右侧队员ID (number)
 *   T_0_1_2: 队伍1ID (number)
 *   T_0_1_3: 队伍1名称 (string)
 *   T_0_1_4: 队伍1队员1信息 (对象: { id: number, name: string })
 *   T_0_1_5: 队伍1队员2信息 (对象: { id: number, name: string })
 *   T_0_1_6: 队伍1设备名称 (string)
 *   T_0_1_7: 队伍1设备MAC地址 (string)
 *   T_0_1_8: 队伍1设备连接模式 (string)
 *   T_0_1_9: 队伍1信息列表 (string[])
 */
export class T_0_1_0 {
  readonly t_0_1_1: T_0_1_1;
  readonly t_0_1_2: T_0_1_2;
  readonly t_0_1_3: T_0_1_3;
  readonly t_0_1_4: T_0_1_4;
  readonly t_0_1_5: T_0_1_5;
  readonly t_0_1_6: T_0_1_6;
  readonly t_0_1_7: T_0_1_7;
  readonly t_0_1_8: T_0_1_8;
  readonly t_0_1_9: T_0_1_9;

  constructor(
    t_0_1_1: number,
    t_0_1_2: number,
    t_0_1_3: string,
    t_0_1_4: { id: number; name: string },
    t_0_1_5: { id: number; name: string },
    t_0_1_6: string,
    t_0_1_7: string,
    t_0_1_8: string,
    t_0_1_9: string[]
  ) {
    this.t_0_1_1 = new T_0_1_1(t_0_1_1);
    this.t_0_1_2 = new T_0_1_2(t_0_1_2);
    this.t_0_1_3 = new T_0_1_3(t_0_1_3);
    this.t_0_1_4 = new T_0_1_4(t_0_1_4.id, t_0_1_4.name);
    this.t_0_1_5 = new T_0_1_5(t_0_1_5.id, t_0_1_5.name);
    this.t_0_1_6 = new T_0_1_6(t_0_1_6);
    this.t_0_1_7 = new T_0_1_7(t_0_1_7);
    this.t_0_1_8 = new T_0_1_8(t_0_1_8);
    this.t_0_1_9 = new T_0_1_9(t_0_1_9);
  }

  /**
   * 静态工厂方法：生成带默认硬编码数据的 T_0_1_0 实例
   */
  public static initialize(): T_0_1_0 {
    // 与 SpringBoot 中完全相同的队伍名称列表
    const teamNames = [
      "Blue Team", "Red Team", "Black Team", "Pink Team", "White Team",
      "Orange Team", "Team One", "Team Two", "Team A", "Team B"
    ];

    // 硬编码的默认数据（参考 SpringBoot 例子）
    const rightMemberId = 2;
    const teamId = 1;
    const teamName = "Blue Team";
    const member1 = { id: 1, name: "Player One-1" };
    const member2 = { id: 2, name: "Player One-2" };
    const deviceName = "deviceName1";
    const macAddress = "AA:BB:CC:DD:EE:01";
    const connectionMode = "WIFI";

    return new T_0_1_0(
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
