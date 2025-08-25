// ------------------- E_1_18.ts 开始 -------------------
/**
 * E_1_18: 获取初始游戏状态成功事件
 *
 * 此事件封装获取初始游戏状态成功时返回的各项数据，
 * 包括比赛ID、状态、比赛事件、得分、当前发球相关信息，
 * 以及队伍1和队伍2的信息（包含队员id与姓名）、语音选项、当前语音和音频序列。
 */
export class E_1_18 {
  // 比赛ID
  readonly matchId: string;
  // 比赛状态
  readonly status: string;
  // 比赛事件
  readonly gameEvent: string;
  // 队伍1得分
  readonly score1: number;
  // 队伍2得分
  readonly score2: number;
  // 当前发球方
  readonly curServer: string;
  // 队伍1右侧队员标识
  readonly r1: string;
  // 队伍2右侧队员标识
  readonly r2: string;
  // 当前发球次数
  readonly serveNumber: number;
  // 队伍1数据：包含队伍1ID、队伍名称、队员1和队员2的 id 与姓名
  readonly team1: { 
    teamId: number; 
    teamName: string; 
    player1Id: number; 
    player1Name: string; 
    player2Id: number; 
    player2Name: string; 
  };
  // 队伍2数据：包含队伍2ID、队伍名称、队员1和队员2的 id 与姓名
  readonly team2: { 
    teamId: number; 
    teamName: string; 
    player1Id: number; 
    player1Name: string; 
    player2Id: number; 
    player2Name: string; 
  };
  // 语音选项
  readonly voiceOptions: string[];
  // 当前语音
  readonly currentVoice: string;
  // 音频序列
  readonly audioSequence: string[];

  /**
   * 构造函数
   * @param matchId 比赛ID
   * @param status 比赛状态
   * @param gameEvent 比赛事件
   * @param score1 队伍1得分
   * @param score2 队伍2得分
   * @param curServer 当前发球方
   * @param r1 队伍1右侧队员标识
   * @param r2 队伍2右侧队员标识
   * @param serveNumber 当前发球次数
   * @param team1 队伍1数据对象（包含队员id与姓名）
   * @param team2 队伍2数据对象（包含队员id与姓名）
   * @param voiceOptions 语音选项数组
   * @param currentVoice 当前语音
   * @param audioSequence 音频序列数组
   */
  constructor(
    matchId: string,
    status: string,
    gameEvent: string,
    score1: number,
    score2: number,
    curServer: string,
    r1: string,
    r2: string,
    serveNumber: number,
    team1: { teamId: number; teamName: string; player1Id: number; player1Name: string; player2Id: number; player2Name: string; },
    team2: { teamId: number; teamName: string; player1Id: number; player1Name: string; player2Id: number; player2Name: string; },
    voiceOptions: string[],
    currentVoice: string,
    audioSequence: string[]
  ) {
    this.matchId = matchId;
    this.status = status;
    this.gameEvent = gameEvent;
    this.score1 = score1;
    this.score2 = score2;
    this.curServer = curServer;
    this.r1 = r1;
    this.r2 = r2;
    this.serveNumber = serveNumber;
    this.team1 = team1;
    this.team2 = team2;
    this.voiceOptions = voiceOptions;
    this.currentVoice = currentVoice;
    this.audioSequence = audioSequence;
  }
}
// ------------------- E_1_18.ts 结束 -------------------
