// ------------------- S_1_0_X.ts 开始 -------------------
/**
 * 原文件中已有的注释和 import 不删除，全部保留！
 */
import type { S_1_0 } from "./S_1_0.js";
import { T_5_0_0 } from "../U9_domain/U9_2_aggregates/T_5_0_0.js"; // 用户
import { T_2_0_0 } from "../U9_domain/U9_2_aggregates/T_2_0_0.js"; // 趣味时间
import type { S_1_5 } from "./S_1_5.js";
import type { S_1_2 } from "./S_1_2.js"; // 引入 S_1_2 仓储
import { T_1_0_0 } from "../U9_domain/U9_2_aggregates/T_1_0_0.js"; // 新增：比赛聚合根
import type { S_1_1 } from "./S_1_1.js"; // 新增：比赛仓储
import { T_3_0_0 } from "../U9_domain/U9_2_aggregates/T_3_0_0.js"; // 新增：队伍设备设置聚合根
import type { S_1_3 } from "./S_1_3.js"; // 新增：队伍设备设置仓储

export class S_1_0_X implements S_1_0 {
  private userRepository: S_1_5;
  private funTimeRepository: S_1_2; // 趣味时间仓储
  private matchRepository: S_1_1;   // 比赛仓储
  private teamDeviceRepository: S_1_3; // 队伍设备设置仓储

  constructor(
    userRepository: S_1_5,
    funTimeRepository: S_1_2, // 注入趣味时间仓储
    matchRepository: S_1_1,   // 注入比赛仓储
    teamDeviceRepository: S_1_3 // 注入队伍设备设置仓储
  ) {
    this.userRepository       = userRepository;
    this.funTimeRepository    = funTimeRepository;
    this.matchRepository      = matchRepository;
    this.teamDeviceRepository = teamDeviceRepository;
  }

  async saveAggregate<T>(aggregate: T): Promise<void> {
    if (aggregate instanceof T_5_0_0) {
      await this.userRepository.saveUserToCache(aggregate);
    } else if (aggregate instanceof T_2_0_0) {
      await this.funTimeRepository.saveFunTimeToCache(aggregate);
    } else if (aggregate instanceof T_1_0_0) {
      await this.matchRepository.saveMatchToCache(aggregate);
    } else if (aggregate instanceof T_3_0_0) {
      // 新增：保存队伍设备设置聚合根
      await this.teamDeviceRepository.saveTeamDeviceSettingsToCache(aggregate);
    }
  }

  async getAggregate<T>(
    identifier: string,
    clazz: new (...args: any[]) => T
  ): Promise<T | null> {
    if (clazz === T_5_0_0) {
      return (await this.userRepository.getUserByEmailFromCache(identifier)) as T;
    } else if (clazz === T_2_0_0) {
      return (await this.funTimeRepository.getFunTimeByIdFromCache(identifier)) as T;
    } else if (clazz === T_1_0_0) {
      return (await this.matchRepository.getMatchByIdFromCache(identifier)) as T;
    } else if (clazz === T_3_0_0) {
      // 新增：获取队伍设备设置聚合根
      return (await this.teamDeviceRepository.getTeamDeviceSettingsByIdFromCache(identifier)) as T;
    } else {
      throw new Error("Unsupported aggregate class");
    }
  }
}
// ------------------- S_1_0_X.ts 结束 -------------------
