// 文件路径: D:/greenbloo/now_program/my-vue3-uniapp/src/U9_domain/U9_5_events/P_3/P_3_V_2_S.ts

/**
 * P_3_V_2_S: 获取队伍2列表成功事件
 * 当 P_3_D_2 服务成功获取并返回队伍2信息列表时发布此事件。
 *
 * 字段：
 *   - team2List：队伍2信息列表，string[] 类型
 *   - team2Name：当前队伍2的名称，string 类型
 */
export class P_3_V_2_S {
  readonly team2List: string[];
  readonly team2Name: string;

  /**
   * 构造函数接受队伍2信息列表和当前队伍名称并赋值为只读属性
   * @param team2List - 队伍2信息列表
   * @param team2Name - 当前队伍2的名称
   */
  constructor(team2List: string[], team2Name: string) {
    this.team2List = team2List;
    this.team2Name = team2Name;
  }
}
