// ------------------- T_1_0_13.ts 开始 -------------------
/**
 * T_1_0_13: 回溯状态
 * 数据结构：链式实现快照栈，用以存储一次回溯所需的关键数据。
 * 通过 previous 属性构成快照链表，方便撤销操作。
 *
 * 设计参考 Android 端：
 *   status: 比赛状态，对应 T_1_0_2.value
 *   gameEvent: 比赛事件，对应 T_1_0_12.value
 *   score1: 选手1得分，对应 T_1_0_3.value
 *   score2: 选手2得分，对应 T_1_0_4.value
 *   curServerId: 当前发球方队员ID，对应 T_1_0_6.value
 *   curServerTeam: 当前发球方队伍，对应 T_1_0_7.value
 *   currentServeNumber: 当前发球是第几发，对应 T_1_0_9.value
 *   r1: 队伍1右侧队员ID，对应 T_1_0_10.value
 *   r2: 队伍2右侧队员ID，对应 T_1_0_11.value
 *   inputSequence: 当前输入次序，对应 T_1_0_5.value
 *   previous: 指向前一个回溯快照（链式结构），无快照时为 null
 */
export class T_1_0_13 {
  // 比赛状态（例如："playing", "paused", "finished" 等）
  readonly status: string;
  // 比赛事件（例如："score", "fault", "timeout" 等）
  readonly gameEvent: string;
  // 选手1得分
  readonly score1: number;
  // 选手2得分
  readonly score2: number;
  // 当前发球方队员ID
  readonly curServerId: number;
  // 当前发球方队伍编号
  readonly curServerTeam: number;
  // 当前发球是第几发
  readonly currentServeNumber: number;
  // 队伍1右侧队员ID
  readonly r1: number;
  // 队伍2右侧队员ID
  readonly r2: number;
  // 当前输入次序（例如：用户输入操作的顺序标识）
  readonly inputSequence: string;
  // 链式快照：指向前一个回溯快照对象；若无前一个则为 null
  readonly previous: T_1_0_13 | null;

  /**
   * 构造函数
   * @param status 比赛状态（字符串）
   * @param gameEvent 比赛事件（字符串）
   * @param score1 选手1得分（数字）
   * @param score2 选手2得分（数字）
   * @param curServerId 当前发球方队员ID（数字）
   * @param curServerTeam 当前发球方队伍（数字）
   * @param currentServeNumber 当前发球是第几发（数字）
   * @param r1 队伍1右侧队员ID（数字）
   * @param r2 队伍2右侧队员ID（数字）
   * @param inputSequence 当前输入次序（字符串）
   * @param previous 前一个快照（T_1_0_13 或 null），默认为 null
   */
  constructor(
    status: string,
    gameEvent: string,
    score1: number,
    score2: number,
    curServerId: number,
    curServerTeam: number,
    currentServeNumber: number,
    r1: number,
    r2: number,
    inputSequence: string,
    previous: T_1_0_13 | null = null
  ) {
    // 初始化各个属性，赋值基本数据类型
    this.status = status;
    this.gameEvent = gameEvent;
    this.score1 = score1;
    this.score2 = score2;
    this.curServerId = curServerId;
    this.curServerTeam = curServerTeam;
    this.currentServeNumber = currentServeNumber;
    this.r1 = r1;
    this.r2 = r2;
    this.inputSequence = inputSequence;
    this.previous = previous;
  }

  /**
   * 将当前 T_1_0_13 对象及链式快照转换为纯 JSON 对象，方便缓存存储
   * @returns 返回一个 JSON 对象，包含当前对象所有属性，previous 字段为嵌套的 JSON 对象或 null
   */
  public toJSON(): any {
    return {
      status: this.status,
      gameEvent: this.gameEvent,
      score1: this.score1,
      score2: this.score2,
      curServerId: this.curServerId,
      curServerTeam: this.curServerTeam,
      currentServeNumber: this.currentServeNumber,
      r1: this.r1,
      r2: this.r2,
      inputSequence: this.inputSequence,
      // 如果存在前一个快照，则递归调用 toJSON；否则为 null
      previous: this.previous ? this.previous.toJSON() : null
    };
  }

  /**
   * 静态方法：从 JSON 数据还原 T_1_0_13 对象及其链式结构
   * @param json JSON 对象，必须包含当前对象所有属性，previous 字段可为嵌套 JSON 或 null
   * @returns 返回新创建的 T_1_0_13 对象
   */
  public static fromJSON(json: any): T_1_0_13 {
    // 如果 JSON 数据不存在或为 null，则直接返回 null（根据业务需求，可抛错或返回 null）
    if (!json) return null;
    // 递归还原 previous 对象
    const previous = json.previous ? T_1_0_13.fromJSON(json.previous) : null;
    // 根据 JSON 中的字段创建新的 T_1_0_13 实例
    return new T_1_0_13(
      json.status,
      json.gameEvent,
      json.score1,
      json.score2,
      json.curServerId,
      json.curServerTeam,
      json.currentServeNumber,
      json.r1,
      json.r2,
      json.inputSequence,
      previous
    );
  }
}
// ------------------- T_1_0_13.ts 结束 -------------------
