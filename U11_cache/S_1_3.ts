// ------------------- S_1_3.ts 开始 -------------------
/**
 * S_1_3: 队伍设备设置聚合根仓储具体实现类
 * 主要负责读写 T_3_0_0（队伍设备设置聚合根）的信息，
 * 保存时直接使用聚合根构造时的原始字段，而不引用内部值对象！
 */

import { T_3_0_0 } from "../U9_domain/U9_2_aggregates/T_3_0_0.js";
import { T_0_1_0 } from "../U9_domain/U9_3_entities/T_0_1_0.js";
import { T_0_2_0 } from "../U9_domain/U9_3_entities/T_0_2_0.js";
import { T_3_0_1 } from "../U9_domain/U9_4_value-objects/T_3_0_1.js";

/* ① 新增：一级缓存工具 & 单例缓存 */
import { getWithCache } from "../U7_utils/CacheHelper.js";
import cache from "@/U12_cache/SimpleCache";

export class S_1_3 {
  private storageKeyPrefix = "teamDevice_";

  private getStorageItem(key: string): string | null {
    if (typeof localStorage !== "undefined") {
      return localStorage.getItem(key);
    } else if (typeof uni !== "undefined" && typeof uni.getStorageSync === "function") {
      try {
        return uni.getStorageSync(key);
      } catch (err) {
        console.error("S_1_3: 无法获取存储项", key, err);
        return null;
      }
    } else {
      console.warn("S_1_3: 找不到可用的存储 API。");
      return null;
    }
  }

  private setStorageItem(key: string, value: string): void {
    if (typeof localStorage !== "undefined") {
      localStorage.setItem(key, value);
    } else if (typeof uni !== "undefined" && typeof uni.setStorageSync === "function") {
      try {
        uni.setStorageSync(key, value);
      } catch (err) {
        console.error("S_1_3: 无法设置存储项", key, err);
      }
    } else {
      console.warn("S_1_3: 找不到可用的存储 API。");
    }
  }

  /**
   * 保存 T_3_0_0 到存储
   * 注意：直接使用聚合根构造时的各个字段（基本类型）
   */
  public async saveTeamDeviceSettingsToCache(aggregate: T_3_0_0): Promise<void> {
    const id  = aggregate.t_3_0_1.value;
    const key = this.storageKeyPrefix + id;

    const payload = {
      id,
      team1: {
        rightMemberId:  aggregate.t_0_1_0.t_0_1_1.value,
        teamId:         aggregate.t_0_1_0.t_0_1_2.value,
        teamName:       aggregate.t_0_1_0.t_0_1_3.value,
        member1:        { id: aggregate.t_0_1_0.t_0_1_4.id, name: aggregate.t_0_1_0.t_0_1_4.name },
        member2:        { id: aggregate.t_0_1_0.t_0_1_5.id, name: aggregate.t_0_1_0.t_0_1_5.name },
        deviceName:     aggregate.t_0_1_0.t_0_1_6.value,
        macAddress:     aggregate.t_0_1_0.t_0_1_7.value,
        connectionMode: aggregate.t_0_1_0.t_0_1_8.value,
        infoList:       aggregate.t_0_1_0.t_0_1_9.value
      },
      team2: {
        rightMemberId:  aggregate.t_0_2_0.t_0_2_1.value,
        teamId:         aggregate.t_0_2_0.t_0_2_2.value,
        teamName:       aggregate.t_0_2_0.t_0_2_3.value,
        member1:        { id: aggregate.t_0_2_0.t_0_2_4.id, name: aggregate.t_0_2_0.t_0_2_4.name },
        member2:        { id: aggregate.t_0_2_0.t_0_2_5.id, name: aggregate.t_0_2_0.t_0_2_5.name },
        deviceName:     aggregate.t_0_2_0.t_0_2_6.value,
        macAddress:     aggregate.t_0_2_0.t_0_2_7.value,
        connectionMode: aggregate.t_0_2_0.t_0_2_8.value,
        infoList:       aggregate.t_0_2_0.t_0_2_9.value
      }
    };

    this.setStorageItem(key, JSON.stringify(payload));
    console.log(`S_1_3: 已将队伍设备设置存入存储, key=${key}`);
	
	/* ② 写入一级缓存（TTL 300 s，按需调整） */
	    cache.set(key, aggregate, 300);
	    const cachedData = cache.get(key);
	    if (cachedData) {
	        console.log("S_1_3: 从缓存中读取到的数据:", cachedData);
	    } else {
	        console.warn("S_1_3: 尝试从缓存中读取数据但未找到，可能存入失败或键不匹配。");
	    }
  }

  /**
   * 根据 ID 从存储加载 T_3_0_0
   * 注意：读取后用原始字段重建聚合根
   */
  public async getTeamDeviceSettingsByIdFromCache(id: string): Promise<T_3_0_0 | null> {
    const key = this.storageKeyPrefix + id;
     /* ③ 用 getWithCache 包裹原解析流程 */
        return getWithCache<T_3_0_0 | null>(
          key,
          async () => {
            const str = this.getStorageItem(key);
            if (!str) {
              console.warn(`S_1_3: 存储中未找到缓存cache key=${key}`);
              return null;
            }
    
            try {
              const data = JSON.parse(str);
              const team1 = new T_0_1_0(
                data.team1.rightMemberId,
                data.team1.teamId,
                data.team1.teamName,
                data.team1.member1,
                data.team1.member2,
                data.team1.deviceName,
                data.team1.macAddress,
                data.team1.connectionMode,
                data.team1.infoList
              );
              const team2 = new T_0_2_0(
                data.team2.rightMemberId,
                data.team2.teamId,
                data.team2.teamName,
                data.team2.member1,
                data.team2.member2,
                data.team2.deviceName,
                data.team2.macAddress,
                data.team2.connectionMode,
                data.team2.infoList
              );
              const idVo = new T_3_0_1(data.id);
              console.log(`S_1_3: 成功解析队伍设备设置, key=${key}`);
              return new T_3_0_0(team1, team2, idVo);
            } catch (err) {
              console.error(`S_1_3: 解析存储数据失败, key=${key}`, err);
              return null;
            }
          },
          300   // TTL 与保存时一致
        );
      }
}
// ------------------- S_1_3.ts 结束 -------------------