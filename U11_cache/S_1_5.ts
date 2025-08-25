/* D:/sources/pickleball_ts/my-vue3-uniapp/src/U11_cache/S_1_5.ts */
import { T_5_0_0 } from "../U9_domain/U9_2_aggregates/T_5_0_0.js";
import { T_5_0_1 } from "../U9_domain/U9_4_value-objects/T_5_0_1.js";
import { T_5_0_2 } from "../U9_domain/U9_4_value-objects/T_5_0_2.js";
import { T_5_0_3 } from "../U9_domain/U9_4_value-objects/T_5_0_3.js";
import { T_5_0_4 } from "../U9_domain/U9_4_value-objects/T_5_0_4.js";
import { T_5_0_5 } from "../U9_domain/U9_4_value-objects/T_5_0_5.js";
import { T_5_0_6 } from "../U9_domain/U9_4_value-objects/T_5_0_6.js";
import { T_5_0_7 } from "../U9_domain/U9_4_value-objects/T_5_0_7.js";
import { T_5_0_8 } from "../U9_domain/U9_4_value-objects/T_5_0_8.js";
import { T_5_0_9 } from "../U9_domain/U9_4_value-objects/T_5_0_9.js";
import { T_5_0_10 } from "../U9_domain/U9_4_value-objects/T_5_0_10.js";
import { T_5_0_11 } from "../U9_domain/U9_4_value-objects/T_5_0_11.js";
import { T_5_0_12 } from "../U9_domain/U9_4_value-objects/T_5_0_12.js";
import { T_5_0_13 } from "../U9_domain/U9_4_value-objects/T_5_0_13.js";

/* ① 新增：一级缓存工具 & 单例缓存 */
import { getWithCache } from "../U7_utils/CacheHelper.js";
import cache from "@/U12_cache/SimpleCache";

export class S_1_5 {
  private storageKeyPrefix = "user_";

  // 私有辅助方法：根据当前环境获取存储项
  private getStorageItem(key: string): string | null {
    if (typeof localStorage !== "undefined") {
      return localStorage.getItem(key);
    } else if (typeof uni !== "undefined" && typeof uni.getStorageSync === "function") {
      try {
        return uni.getStorageSync(key);
      } catch (err) {
        console.error("S_1_5: 无法获取存储项", key, err);
        return null;
      }
    } else {
      console.warn("S_1_5: 找不到可用的存储 API。");
      return null;
    }
  }

  // 私有辅助方法：根据当前环境设置存储项
  private setStorageItem(key: string, value: string): void {
    if (typeof localStorage !== "undefined") {
      localStorage.setItem(key, value);
    } else if (typeof uni !== "undefined" && typeof uni.setStorageSync === "function") {
      try {
        uni.setStorageSync(key, value);
      } catch (err) {
        console.error("S_1_5: 无法设置存储项", key, err);
      }
    } else {
      console.warn("S_1_5: 找不到可用的存储 API。");
    }
  }

  /**
   * 将用户聚合根实例保存到存储（localStorage 或 uni-app 存储接口）
   * @param user 用户聚合根实例 (T_5_0_0)
   */
  async saveUserToCache(user: T_5_0_0): Promise<void> {
    const key = this.storageKeyPrefix + user.email.value;
    const userData = JSON.stringify({
      email: user.email.value,
      password: user.password.value,
      userId: user.userId.value,
      username: user.username.value,
      role: user.role.value,
      authToken: user.authToken.value,
      refreshToken: user.refreshToken.value,
      expiresAt: user.expiresAt.value,
      rememberMe: user.rememberMe.value,
      firstName: user.firstName.value,
      lastName: user.lastName.value,
      phoneNumber: user.phoneNumber.value,
      rememberAccountPassword: user.rememberAccountPassword.value
    });
    this.setStorageItem(key, userData);
    console.log(`S_1_5: 已将用户数据存入存储, key=${key}`);
	
	 /* ——② 新增：写入内存缓存（TTL 30 s，按需调整）—— */
	    cache.set(key, userData, 30);
    // ⭐ 验证点：尝试从缓存中获取数据并打印
    const cachedData = cache.get(key);
    if (cachedData) {
        console.log("S_1_5: 从缓存中读取到的数据:", cachedData);
    } else {
        console.warn("S_1_5: 尝试从缓存中读取数据但未找到，可能存入失败或键不匹配。");
    }
  }

  /**
   * 根据邮箱从存储中加载用户聚合根实例
   * 先查一级缓存 → miss 时解析存储并写回缓存
   * @param email 用户邮箱（string）
   * @returns 返回 T_5_0_0 实例，如数据不存在则返回 null
   */
  async getUserByEmailFromCache(email: string): Promise<T_5_0_0 | null> {
    const key = this.storageKeyPrefix + email;
     /* ——③ 用 getWithCache 包一层—— */
        return getWithCache<T_5_0_0 | null>(
          key,
          async () => {
            const userData = this.getStorageItem(key);
            if (!userData) {
              console.warn(`S_1_5: 存储中未找到 key=${key}`);
              return null;
            }
            try {
              const data = JSON.parse(userData);
              /* ——— 值对象重建逻辑原封不动 ——— */
              const t_email = new T_5_0_1(data.email);
              const t_password = new T_5_0_2(data.password);
              const t_userId = new T_5_0_3(data.userId);
              const t_username = new T_5_0_4(data.username);
              const t_role = new T_5_0_5(data.role);
              const t_authToken = new T_5_0_6(data.authToken);
              const t_refreshToken = new T_5_0_7(data.refreshToken);
              const t_expiresAt = new T_5_0_8(data.expiresAt);
              const t_rememberMe = new T_5_0_9(data.rememberMe);
              const t_firstName = new T_5_0_10(data.firstName);
              const t_lastName = new T_5_0_11(data.lastName);
              const t_phoneNumber = new T_5_0_12(data.phoneNumber);
              const t_rememberAccountPassword = new T_5_0_13(data.rememberAccountPassword);
    
              const user = new T_5_0_0(
                t_email,
                t_password,
                t_userId,
                t_username,
                t_role,
                t_authToken,
                t_refreshToken,
                t_expiresAt,
                t_rememberMe,
                t_firstName,
                t_lastName,
                t_phoneNumber,
                t_rememberAccountPassword
              );
              console.log(`S_1_5: 成功从存储解析用户数据, key=${key}`);
              return user;
            } catch (error) {
              console.error(`S_1_5: 解析存储数据失败, key=${key}`, error);
              return null;
            }
          },
          30   // TTL：30 s；想长期缓存可传 0/undefined
        );
      }
}
