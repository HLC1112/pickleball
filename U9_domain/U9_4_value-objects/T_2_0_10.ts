// T_2_0_10.ts
// T_2_0_10: 低电量报警百分比
// 数据类型: Number (Int)
// 设置趣味时间中低电量报警的电量百分比阈值
export class T_2_0_10 {
  readonly value: number;  // 存储低电量报警百分比（整数）
  constructor(value: number) {
    this.value = value;
  }
}
