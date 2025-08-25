// T_2_0_8.ts
// T_2_0_8: 遮罩层显示时间
// 数据类型: Number (Int)
// 记录趣味时间中遮罩层的显示时长
export class T_2_0_8 {
  readonly value: number;  // 存储遮罩层显示时间（整数，单位：毫秒或秒，根据业务设定）
  constructor(value: number) {
    this.value = value;
  }
}
