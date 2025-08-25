// 文件路径: D:/greenbloo/now_program/my-vue3-uniapp/src/U9_domain/U9_5_events/P_3/P_3_V_1_S.ts

/**
 * P_3_V_1_S: 初始化设备设置成功事件
 * 当 P_3_D_1 服务成功获取并返回队伍1信息列表时发布此事件。
 *
 * 字段：
 *   - team1List：队伍1信息列表，string[] 类型
 *   - team1Name：当前队伍1的名称，string 类型
 */
export class P_3_V_1_S {
  readonly team1List: string[];
  readonly team1Name: string;

  /**
   * 构造函数接受队伍1信息列表和当前队伍名称并赋值为只读属性
   * @param team1List - 队伍1信息列表
   * @param team1Name - 当前队伍1的名称
   */
  constructor(team1List: string[], team1Name: string) {
    this.team1List = team1List;
    this.team1Name = team1Name;
  }
}
