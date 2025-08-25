// 文件路径: D:/greenbloo/now_program/my-vue3-uniapp/src/U9_domain/U9_2_aggregates/T_3_0_0.ts

// 导入队伍1实体，用于聚合根中整合队伍1的数据
import { T_0_1_0 } from "../U9_3_entities/T_0_1_0.js";
// 导入队伍2实体，用于聚合根中整合队伍2的数据
import { T_0_2_0 } from "../U9_3_entities/T_0_2_0.js";
// 导入队伍设备设置ID值对象，用于标识聚合根唯一标识
import { T_3_0_1 } from "../U9_4_value-objects/T_3_0_1.js";

/**
 * T_3_0_0: 队伍设备设置聚合根
 * 字段说明：
 *   T_0_1_0: 队伍1实体（包含设备和队员信息）
 *   T_0_2_0: 队伍2实体（包含设备和队员信息）
 *   T_3_0_1: 队伍设备设置ID (string)，用于标识聚合根的唯一标识
 */
export class T_3_0_0 {
  public t_0_1_0: T_0_1_0;                          // 聚合根中的队伍1实体
  public t_0_2_0: T_0_2_0;                          // 聚合根中的队伍2实体
  public t_3_0_1: T_3_0_1;                          // 聚合根的唯一标识

  /**
   * 构造函数
   * @param t_0_1_0 - 队伍1实体实例
   * @param t_0_2_0 - 队伍2实体实例
   * @param t_3_0_1 - 队伍设备设置ID值对象实例
   */
  constructor(
    t_0_1_0: T_0_1_0,
    t_0_2_0: T_0_2_0,
    t_3_0_1: T_3_0_1
  ) {
    this.t_0_1_0 = t_0_1_0;                        // 初始化队伍1实体
    this.t_0_2_0 = t_0_2_0;                        // 初始化队伍2实体
    this.t_3_0_1 = t_3_0_1;                        // 初始化聚合根唯一标识
  }

  /**
   * 静态工厂方法：生成带默认硬编码数据的 T_3_0_0 实例
   * @param userId - 用于赋值给 T_3_0_1 的字符串 ID
   */
  public static initialize(userId: string): T_3_0_0 {
    const team1 = T_0_1_0.initialize();            // 调用队伍1实体的默认初始化方法
    const team2 = T_0_2_0.initialize();            // 调用队伍2实体的默认初始化方法
    const id    = new T_3_0_1(userId);             // 使用 userId 构造聚合根唯一标识
    return new T_3_0_0(team1, team2, id);          // 返回完整的聚合根实例
  }

  /**
   * 返回队伍1信息列表及当前队伍名称
   * @returns 对象包含:
   *   - team1List: string[]（队伍1信息列表）
   *   - team1Name: string （当前队伍1的名称）
   */
  public getTeam1List(): { team1List: string[]; team1Name: string } {
    return {
      team1List: this.t_0_1_0.t_0_1_9.value,
      team1Name: this.t_0_1_0.t_0_1_3.value
    };
  }

  /**
   * 返回队伍2信息列表及当前队伍名称
   * @returns 对象包含:
   *   - team2List: string[]（队伍2信息列表）
   *   - team2Name: string （当前队伍2的名称）
   */
  public getTeam2List(): { team2List: string[]; team2Name: string } {
    return {
      team2List: this.t_0_2_0.t_0_2_9.value,
      team2Name: this.t_0_2_0.t_0_2_3.value
    };
  }

  /**
   * 将前端下发的队伍信息和设备信息应用到聚合根中
   * @param params 不包含 userId 和 currentDevice
   */
  public updateSettings(params: {
    team1Info: { teamId: string; teamName: string };
    team2Info: { teamId: string; teamName: string };
    team1Device: { deviceName: string; macAddress: string };
    team2Device: { deviceName: string; macAddress: string };
  }): void {
    const { team1Info, team2Info, team1Device, team2Device } = params;

    // —— 从旧实体读取不需要改动的原始字段

    // 队伍1
    const old1 = this.t_0_1_0;
    const rightMemberId1   = old1.t_0_1_1.value;                      // 原右侧队员ID
    const members1         = [                                       
      { id: old1.t_0_1_4.id, name: old1.t_0_1_4.name },              
      { id: old1.t_0_1_5.id, name: old1.t_0_1_5.name }
    ];
    const originalConn1    = old1.t_0_1_8.value;                      // 原连接模式
    const originalList1    = old1.t_0_1_9.value;                      // 原信息列表

    // 队伍2
    const old2 = this.t_0_2_0;
    const rightMemberId2   = old2.t_0_2_1.value;
    const members2         = [
      { id: old2.t_0_2_4.id, name: old2.t_0_2_4.name },
      { id: old2.t_0_2_5.id, name: old2.t_0_2_5.name }
    ];
    const originalConn2    = old2.t_0_2_8.value;
    const originalList2    = old2.t_0_2_9.value;

    // —— 从前端参数读取并转换
    const newTeamId1     = Number(team1Info.teamId);
    const newTeamName1   = team1Info.teamName;
    const newDevName1    = team1Device.deviceName;
    const newMac1        = team1Device.macAddress;

    const newTeamId2     = Number(team2Info.teamId);
    const newTeamName2   = team2Info.teamName;
    const newDevName2    = team2Device.deviceName;
    const newMac2        = team2Device.macAddress;

    // —— 重建队伍1实体并赋值
    this.t_0_1_0 = new T_0_1_0(
      rightMemberId1,
      newTeamId1,
      newTeamName1,
      members1[0],
      members1[1],
      newDevName1,
      newMac1,
      originalConn1,
      originalList1
    );

    // —— 重建队伍2实体并赋值
    this.t_0_2_0 = new T_0_2_0(
      rightMemberId2,
      newTeamId2,
      newTeamName2,
      members2[0],
      members2[1],
      newDevName2,
      newMac2,
      originalConn2,
      originalList2
    );
  }
}
