// 文件路径: C:/sources/pickleball_ts/my-vue3-uniapp/src/U9_domain/U9_4_value-objects/T_3_0_1.ts

/**
 * T_3_0_1: 队伍设备设置ID
 * 数据类型: string
 * 用于标识一场比赛的队伍设备设置聚合根数据信息的唯一标识
 */
export class T_3_0_1 {
  // 定义只读属性 value，数据类型为 string，保存聚合根的唯一标识
  public readonly value: string;

  // 构造函数，接收一个 string 类型的 ID
  constructor(value: string) {
    // 将传入的 ID 赋值给只读属性 value
    this.value = value;
  }
}
