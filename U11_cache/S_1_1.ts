// ------------------- S_1_1.ts 开始 -------------------
/**
 * S_1_1: 比赛聚合根仓储具体实现类
 * 主要负责读写 T_1_0_0（比赛聚合根）的信息，
 * 保存时直接使用聚合根构造时的原始字段，而不引用内部值对象！
 */

import { T_1_0_0 } from "../U9_domain/U9_2_aggregates/T_1_0_0.js";
import { T_1_0_13 } from "../U9_domain/U9_4_value-objects/T_1_0_13.js";
import { T_4_0_0 } from "../U9_domain/U9_2_aggregates/T_4_0_0.js"; // 导入上传载荷类和补充信息接口
import type { ExtraUploadInfo } from "../U9_domain/U9_2_aggregates/T_4_0_0.js";

// import { uploadScore } from '../U3_api/P_7_api.js';

/* ① 新增：一级缓存工具 & 单例缓存 */
import { getWithCache } from "../U7_utils/CacheHelper.js";
import cache from "@/U12_cache/SimpleCache";

export class S_1_1 {
  // 定义用于保存比赛聚合根数据时的存储键前缀
  private storageKeyPrefix = "match_";

  /**
   * 内部方法：根据键名从存储中获取数据
   * @param key 存储键名
   * @returns 返回存储中的字符串（JSON）或 null
   */
  private getStorageItem(key: string): string | null {
    if (typeof localStorage !== "undefined") {
      return localStorage.getItem(key);
    } else if (typeof uni !== "undefined" && typeof uni.getStorageSync === "function") {
      try {
        return uni.getStorageSync(key);
      } catch (err) {
        console.error("S_1_1: 无法获取存储项", key, err);
        return null;
      }
    } else {
      console.warn("S_1_1: 找不到可用的存储 API。");
      return null;
    }
  }

  /**
   * 内部方法：根据键名将字符串数据写入存储
   * @param key 存储键名
   * @param value 要保存的字符串数据（JSON 格式）
   */
  private setStorageItem(key: string, value: string): void {
    if (typeof localStorage !== "undefined") {
      localStorage.setItem(key, value);
    } else if (typeof uni !== "undefined" && typeof uni.setStorageSync === "function") {
      try {
        uni.setStorageSync(key, value);
      } catch (err) {
        console.error("S_1_1: 无法设置存储项", key, err);
      }
    } else {
      console.warn("S_1_1: 找不到可用的存储 API。");
    }
  }

public async saveMatchToCache(match: T_1_0_0): Promise<void> {
  const key = this.storageKeyPrefix + match.t_1_0_1.value;

  /* 1️⃣  读取旧快照（若有）→ 用来推算局数 */
  const oldData     = this.getStorageItem(key);
  const oldSnapshot = oldData ? JSON.parse(oldData) : {};
  const oldGameNo   = Number(oldSnapshot.gameNumber ?? 0);

  /* 2️⃣  计算 startTime / gameNumber（不写入 t_x_x 字段） */
  const startTime  = oldSnapshot.startTime ?? new Date().toISOString();
  const gameNumber =
    match.t_1_0_12.value === "GAME_OVER" && oldSnapshot.t_1_0_12 !== "GAME_OVER"
      ? oldGameNo + 1
      : oldGameNo;

  /* 3️⃣  eventId = uuid + '.' + gameNumber */
  const eventId = Math.floor(Date.now() / 1000);
  
  const rocGameId = oldSnapshot.rocGameId ?? 0; // 从旧快照中获取或默认为0

  /* 4️⃣  组织需要落盘的字段 —— 仍保持原来的 t_1_0_x / team_x 命名 */
  const payloadForStorage = {
    t_1_0_1: match.t_1_0_1.value,
    t_1_0_2: match.t_1_0_2.value,
    t_1_0_3: match.t_1_0_3.value,
    t_1_0_4: match.t_1_0_4.value,
    t_1_0_5: match.t_1_0_5.value,
    t_1_0_6: match.t_1_0_6.value,
    t_1_0_7: match.t_1_0_7.value,
    t_1_0_8: match.t_1_0_8.value,
    t_1_0_9: match.t_1_0_9.value,
    t_1_0_10: match.t_1_0_10.value,
    t_1_0_11: match.t_1_0_11.value,
    t_1_0_12: match.t_1_0_12.value,
    t_1_0_13: match.t_1_0_13 ? match.t_1_0_13.toJSON() : null,
    t_1_0_14: match.t_1_0_14.value,
    t_1_0_15: match.t_1_0_15.value,
    t_1_0_16: match.t_1_0_16.value,
    t_1_0_17: match.t_1_0_17.value,
    t_1_0_18: match.t_1_0_18.value,
    /* 队伍 1 */
    team1_t_0_1: match.t_0_1_0.t_0_1_1.value,
    team1_t_0_2: match.t_0_1_0.t_0_1_2.value,
    team1_t_0_3: match.t_0_1_0.t_0_1_3.value,
    team1_t_0_4: { id: match.t_0_1_0.t_0_1_4.id, name: match.t_0_1_0.t_0_1_4.name },
    team1_t_0_5: { id: match.t_0_1_0.t_0_1_5.id, name: match.t_0_1_0.t_0_1_5.name },
    /* 队伍 2 */
    team2_t_0_1: match.t_0_2_0.t_0_2_1.value,
    team2_t_0_2: match.t_0_2_0.t_0_2_2.value,
    team2_t_0_3: match.t_0_2_0.t_0_2_3.value,
    team2_t_0_4: { id: match.t_0_2_0.t_0_2_4.id, name: match.t_0_2_0.t_0_2_4.name },
    team2_t_0_5: { id: match.t_0_2_0.t_0_2_5.id, name: match.t_0_2_0.t_0_2_5.name },

    /* 🔸 额外上下文字段（普通名字，不是 t_1_0_19…）*/
    startTime,   // 首次写入即固定
    gameNumber: gameNumber,
    eventId,
	rocGameId, // 添加 rocGameId 到存储载荷
  };

  /* 5️⃣  只写一次存储 & 缓存 */
  const jsonStr = JSON.stringify(payloadForStorage);
  this.setStorageItem(key, jsonStr);
  cache.set(key, match, 60);
  console.log(`S_1_1: 已存储, key=${key}, gameNumber=${gameNumber}`);

  /* 6️⃣  后台上传 */
  this.uploadScoreInBackground(match, { startTime, gameNumber, eventId, rocGameId });
}
 /**
   * 在后台组装并上传分数
   */
  private async uploadScoreInBackground(match: T_1_0_0, contextData: Partial<ExtraUploadInfo>): Promise<void> {
    try {
      console.log("S_1_1: 开始在后台组装上传载荷...");

      // ---------- 【核心修正】 ----------
      // 将 GPS 获取逻辑内联，并增加健壮的错误处理
      let lat: number | null = null;
      let lng: number | null = null;
      
      try {
        const location: { lat: number | null; lng: number | null } = await new Promise((resolve) => {
          if (typeof uni !== "undefined" && uni.getLocation) {
            uni.getLocation({
              type: 'wgs84',
              success: (res) => resolve({ lat: res.latitude, lng: res.longitude }),
              fail: () => resolve({ lat: null, lng: null }),
            });
          } else {
            // 如果不处于 uni-app 环境，可以直接认为定位失败
            resolve({ lat: null, lng: null });
          }
        });
        lat = location.lat;
        lng = location.lng;
      } catch (gpsError) {
        // 捕获 uni.getLocation 可能抛出的任何异常 (比如 "not implemented")
        console.warn("S_1_1: 获取GPS位置失败，将使用null值继续。", gpsError);
        // lat 和 lng 保持为 null
      }
      // ------------------------------------

      const fullContextData: ExtraUploadInfo = {
        ...contextData,
        // 确保 lat 和 lng 在传递给 ExtraUploadInfo 时转换为 string
        gpsLat: lat !== null ? lat.toString() : null,
        gpsLng: lng !== null ? lng.toString() : null,
      };

      const payload = T_4_0_0.create(match, fullContextData);
      
      // 调用 toJSON 前，payload 必须是 T_4_0_0 的有效实例
      // uploadScore(payload.toJSON()).catch((err: { message: any; }) => {
      //   console.error(`S_1_1: 上传比分失败 – ${err?.message || err}`);
      // });

    } catch (err: any) {
      // 这个 catch 现在主要捕获 T_4_0_0.create 或其他同步代码的错误
      console.error(`S_1_1: 组装上传载荷过程中发生错误`, err.message);
    }
  }

  /**
   * 根据比赛ID从存储中加载比赛聚合根 T_1_0_0
   * 注意：读取后直接使用 JSON 中的原始字段重建聚合根，
   * 对回溯状态字段，通过 fromJSON() 进行还原
   * 先读取一级缓存，miss 时再走存储 → 解析 → 写回缓存
   * @param matchId 比赛ID
   * @returns 返回 T_1_0_0 实例或 null
   */
  public async getMatchByIdFromCache(matchId: string): Promise<T_1_0_0 | null> {
    const key = this.storageKeyPrefix + matchId;
/* ③ 整段逻辑包进 getWithCache() */
    return getWithCache<T_1_0_0 | null>(
      key,
      async () => {
        const matchData = this.getStorageItem(key);
        if (!matchData) {
          console.warn(`S_1_1: 存储中未找到cache缓存 key=${key}`);
          return null;
        }
        try {
          const data = JSON.parse(matchData);
          const match = new T_1_0_0(
            data.t_1_0_1, data.t_1_0_2, data.t_1_0_3, data.t_1_0_4,
            data.t_1_0_5, data.t_1_0_6, data.t_1_0_7, data.t_1_0_8,
            data.t_1_0_9, data.t_1_0_10, data.t_1_0_11, data.t_1_0_12,
            data.t_1_0_13 ? T_1_0_13.fromJSON(data.t_1_0_13) : null,
            data.t_1_0_14, data.t_1_0_15, data.t_1_0_16,
            data.t_1_0_17, data.t_1_0_18,
            /* 队伍1 */
            data.team1_t_0_1, data.team1_t_0_2, data.team1_t_0_3,
            data.team1_t_0_4, data.team1_t_0_5,
            /* 队伍2 */
            data.team2_t_0_1, data.team2_t_0_2, data.team2_t_0_3,
            data.team2_t_0_4, data.team2_t_0_5
          );
          console.log(`S_1_1: 成功从存储解析比赛数据, key=${key}`);
          return match;
        } catch (error) {
          console.error(`S_1_1: 解析存储数据失败, key=${key}`, error);
          return null;
        }
      },
      60   // TTL：60 s；若想长期缓存可传 0/undefined
    );
  }
}

function getCurrentLocation(): { lat: any; lng: any; } | PromiseLike<{ lat: any; lng: any; }> {
	throw new Error("Function not implemented.");
}

function uuidv4() {
	throw new Error("Function not implemented.");
}
// ------------------- S_1_1.ts 结束 -------------------
