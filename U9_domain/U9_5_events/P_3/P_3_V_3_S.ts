// ------------------- P_3_V_3_S.ts 开始 -------------------

/**
 * P_3_V_3_S: 更新聚合根 T_3_0_0 成功事件
 * 包含前端需要下发的所有字段
 */
export class P_3_V_3_S {
  public readonly userId: string;
  public readonly team1Info: { teamId: string; teamName: string };
  public readonly team2Info: { teamId: string; teamName: string };
  public readonly team1Device: { deviceName: string; macAddress: string };
  public readonly team2Device: { deviceName: string; macAddress: string };
  public readonly currentDevice: any;

  constructor(
    userId: string,
    team1Info: { teamId: string; teamName: string },
    team2Info: { teamId: string; teamName: string },
    team1Device: { deviceName: string; macAddress: string },
    team2Device: { deviceName: string; macAddress: string },
    currentDevice: any
  ) {
    this.userId = userId;
    this.team1Info = team1Info;
    this.team2Info = team2Info;
    this.team1Device = team1Device;
    this.team2Device = team2Device;
    this.currentDevice = currentDevice;
  }
}

// ------------------- P_3_V_3_S.ts 结束 -------------------
