// src/U9_domain/U9_5_events/E_1_14.ts
/**
 * E_1_14: 初始化趣味时间成功事件
 * 包含的字段：funTimeId, voiceOptions, currentVoice, playTo, winBy, capPoints, changeEnds,
 *           maskInput, lockRoc, batteryAlarm
 */
export class E_1_14 {
  readonly funTimeId: string;
  readonly voiceOptions: string[];
  readonly currentVoice: string;
  readonly playTo: number;
  readonly winBy: number;
  readonly capPoints: number;
  readonly changeEnds: boolean;
  readonly maskInput: number;
  readonly lockRoc: boolean;
  readonly batteryAlarm: number;

  constructor(
    funTimeId: string,
    voiceOptions: string[],
    currentVoice: string,
    playTo: number,
    winBy: number,
    capPoints: number,
    changeEnds: boolean,
    maskInput: number,
    lockRoc: boolean,
    batteryAlarm: number
  ) {
    this.funTimeId = funTimeId;
    this.voiceOptions = voiceOptions;
    this.currentVoice = currentVoice;
    this.playTo = playTo;
    this.winBy = winBy;
    this.capPoints = capPoints;
    this.changeEnds = changeEnds;
    this.maskInput = maskInput;
    this.lockRoc = lockRoc;
    this.batteryAlarm = batteryAlarm;
  }
}
