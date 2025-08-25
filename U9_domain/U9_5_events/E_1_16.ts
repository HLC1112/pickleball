 // C:/sources/pickleball_ts/my-vue3-uniapp/src/U9_domain/U9_5_events/E_1_16.ts
 // 新事件 E_1_16：用于保存趣味时间设置成功时的返回
 // 事件中的字段不直接使用值对象，而是使用对应的底层数据类型

 export class E_1_16 {
   // funTimeId: string
   public readonly funTimeId: string;
   // voiceOptions: string[]
   public readonly voiceOptions: string[];
   // currentVoice: string
   public readonly currentVoice: string;
   // finishScore: number
   public readonly finishScore: number;
   // netVictoryScore: number
   public readonly netVictoryScore: number;
   // topScore: number
   public readonly topScore: number;
   // needSwapSide: boolean
   public readonly needSwapSide: boolean;
   // maskDisplayTime: number
   public readonly maskDisplayTime: number;
   // isJoystickLocked: boolean
   public readonly isJoystickLocked: boolean;
   // lowPowerAlertPercentage: number
   public readonly lowPowerAlertPercentage: number;

   constructor(
     funTimeId: string,
     voiceOptions: string[],
     currentVoice: string,
     finishScore: number,
     netVictoryScore: number,
     topScore: number,
     needSwapSide: boolean,
     maskDisplayTime: number,
     isJoystickLocked: boolean,
     lowPowerAlertPercentage: number
   ) {
     this.funTimeId = funTimeId;
     this.voiceOptions = voiceOptions;
     this.currentVoice = currentVoice;
     this.finishScore = finishScore;
     this.netVictoryScore = netVictoryScore;
     this.topScore = topScore;
     this.needSwapSide = needSwapSide;
     this.maskDisplayTime = maskDisplayTime;
     this.isJoystickLocked = isJoystickLocked;
     this.lowPowerAlertPercentage = lowPowerAlertPercentage;
   }
 }
