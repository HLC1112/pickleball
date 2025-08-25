/**
 * E_1_21：团队回合胜利成功事件
 * 当团队成功赢得一局时发布此事件。
 * 用于通知状态管理器更新游戏状态。
 * 
 * 字段：
 *   - matchId：比赛ID，字符串类型
 *   - status：游戏状态，字符串类型
 *   - gameEvent：当前游戏事件标识，字符串类型
 *   - score1：团队1得分，数字类型
 *   - score2：团队2得分，数字类型
 *   - gameSequence：输入序列，字符串类型
 *   - serveNumer：当前发球次数，数字类型
 *   - curServer：当前发球玩家ID，数字类型
 *   - curNumer：当前发球队伍编号，数字类型
 *   - r1：团队1右侧球员ID（字符串），字符串类型
 *   - r2：团队2右侧球员ID（字符串），字符串类型
 *   - audioSequence：音频序列，any[] 类型
 */
export class E_1_21 {
  readonly matchId: string;
  readonly status: string;
  readonly gameEvent: string;
  readonly score1: number;
  readonly score2: number;
  readonly gameSequence: string;
  readonly serveNumer: number;
  readonly curServer: number;
  readonly curNumer: number;
  readonly r1: string;
  readonly r2: string;
  readonly audioSequence: any[];
  readonly topScore!: number;

  /**
   * 构造函数接受所有必需的字段并将它们赋值为只读属性。
   * @param matchId - 比赛ID
   * @param status - 游戏状态
   * @param gameEvent - 当前游戏事件标识
   * @param score1 - 团队1得分
   * @param score2 - 团队2得分
   * @param gameSequence - 输入序列
   * @param serveNumer - 发球次数
   * @param curServer - 当前发球玩家ID
   * @param curNumer - 当前发球队伍编号
   * @param r1 - 团队1右侧球员ID（字符串）
   * @param r2 - 团队2右侧球员ID（字符串）
   * @param audioSequence - 音频序列元素数组
   */
  constructor(
    matchId: string,
    status: string,
    gameEvent: string,
    score1: number,
    score2: number,
    gameSequence: string,
    serveNumer: number,
    curServer: number,
    curNumer: number,
    r1: string,
    r2: string,
    audioSequence: any[],
    topScore: number
  ) {
    this.matchId = matchId;
    this.status = status;
    this.gameEvent = gameEvent;
    this.score1 = score1;
    this.score2 = score2;
    this.gameSequence = gameSequence;
    this.serveNumer = serveNumer;
    this.curServer = curServer;
    this.curNumer = curNumer;
    this.r1 = r1;
    this.r2 = r2;
    this.audioSequence = audioSequence;
  }
}
