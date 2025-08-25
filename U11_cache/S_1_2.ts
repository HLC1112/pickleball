// src/U11_cache/S_1_2.ts
import { T_2_0_0 } from "../U9_domain/U9_2_aggregates/T_2_0_0.js"; // 趣味时间聚合根
import { T_2_0_1 } from "../U9_domain/U9_4_value-objects/T_2_0_1.js"; // 趣味时间ID
import { T_2_0_2 } from "../U9_domain/U9_4_value-objects/T_2_0_2.js"; // 语音选项
import { T_2_0_3 } from "../U9_domain/U9_4_value-objects/T_2_0_3.js"; // 当前语音
import { T_2_0_4 } from "../U9_domain/U9_4_value-objects/T_2_0_4.js"; // 多少分结束
import { T_2_0_5 } from "../U9_domain/U9_4_value-objects/T_2_0_5.js"; // 净胜多少分
import { T_2_0_6 } from "../U9_domain/U9_4_value-objects/T_2_0_6.js"; // 封顶分
import { T_2_0_7 } from "../U9_domain/U9_4_value-objects/T_2_0_7.js"; // 是否换边
import { T_2_0_8 } from "../U9_domain/U9_4_value-objects/T_2_0_8.js"; // 遮罩层显示时间
import { T_2_0_9 } from "../U9_domain/U9_4_value-objects/T_2_0_9.js"; // 是否锁定摇杆
import { T_2_0_10 } from "../U9_domain/U9_4_value-objects/T_2_0_10.js"; // 低电量报警百分比

/* ① 新增：一级缓存工具 & 单例缓存 */
import { getWithCache } from "../U7_utils/CacheHelper.js";
import cache from "@/U12_cache/SimpleCache";

export class S_1_2 {
  private storageKeyPrefix = "funTime_";

  private getStorageItem(key: string): string | null {
    if (typeof localStorage !== "undefined") {
      return localStorage.getItem(key);
    } else if (typeof uni !== "undefined" && typeof uni.getStorageSync === "function") {
      try {
        return uni.getStorageSync(key);
      } catch (err) {
        console.error("S_1_2: 无法获取存储项", key, err);
        return null;
      }
    } else {
      console.warn("S_1_2: 找不到可用的存储 API。");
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
        console.error("S_1_2: 无法设置存储项", key, err);
      }
    } else {
      console.warn("S_1_2: 找不到可用的存储 API。");
    }
  }

  // 保存趣味时间聚合根到存储
  async saveFunTimeToCache(funTime: T_2_0_0): Promise<void> {
    const key = this.storageKeyPrefix + funTime.funTimeId.value;
	  
    const funTimeData = JSON.stringify({
      funTimeId: funTime.funTimeId.value,
      voiceOptions: funTime.voiceOptions.value,
      currentVoice: funTime.currentVoice.value,
      finishScore: funTime.finishScore.value,
      netVictoryScore: funTime.netVictoryScore.value,
      topScore: funTime.topScore.value,
      needSwapSide: funTime.needSwapSide.value,
      maskDisplayTime: funTime.maskDisplayTime.value,
      isJoystickLocked: funTime.isJoystickLocked.value,
      lowPowerAlertPercentage: funTime.lowPowerAlertPercentage.value
    });
    this.setStorageItem(key, funTimeData);
    console.log(`S_1_2: 已将趣味时间数据存入存储, key=${key}`);
	/* ——② 写入内存缓存；TTL 120 s，可按需调整 —— */
	  cache.set(key, funTime, 120);
	  const cachedData = cache.get(key);
	  if (cachedData) {
	      console.log("S_1_2: 从缓存中读取到的数据:", cachedData);
	  } else {
	      console.warn("S_1_2: 尝试从缓存中读取数据但未找到，可能存入失败或键不匹配。");
	  }
	

  }

  // 根据趣味时间ID从存储中获取趣味时间聚合根
  async getFunTimeByIdFromCache(funTimeId: string): Promise<T_2_0_0 | null> {
    const key = this.storageKeyPrefix + funTimeId;
/* ——③ 用 getWithCache 包裹原解析流程 —— */
    return getWithCache<T_2_0_0 | null>(
      key,
      async () => {
        const funTimeData = this.getStorageItem(key);
        if (!funTimeData) {
          console.warn(`S_1_2: 存储中未找到cache的缓存 key=${key}`);
          return null;
        }
        try {
          const data = JSON.parse(funTimeData);
          const funTime = new T_2_0_0(
            new T_2_0_1(data.funTimeId),
            new T_2_0_2(data.voiceOptions),
            new T_2_0_3(data.currentVoice),
            new T_2_0_4(data.finishScore),
            new T_2_0_5(data.netVictoryScore),
            new T_2_0_6(data.topScore),
            new T_2_0_7(data.needSwapSide),
            new T_2_0_8(data.maskDisplayTime),
            new T_2_0_9(data.isJoystickLocked),
            new T_2_0_10(data.lowPowerAlertPercentage)
          );
          console.log(`S_1_2: 成功解析趣味时间数据, key=${key}`);
          return funTime;
        } catch (error) {
          console.error(`S_1_2: 解析存储数据失败, key=${key}`, error);
          return null;
        }
      },
      120   // TTL：同保存处一致
    );
  }
}
