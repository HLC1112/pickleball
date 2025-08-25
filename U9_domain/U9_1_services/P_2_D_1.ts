// FILE: U9_domain/U9_1_services/userAuthService.ts

/**
 * 用户认证领域服务，包含方法 D_1_10 (邮箱/密码登录) 。
 */

import { T_5_0_0 } from "../U9_2_aggregates/T_5_0_0.js";
import { T_5_0_1 } from "../U9_4_value-objects/T_5_0_1.js";
import { T_5_0_2 } from "../U9_4_value-objects/T_5_0_2.js";
import { T_5_0_3 } from "../U9_4_value-objects/T_5_0_3.js";
import { T_5_0_4 } from "../U9_4_value-objects/T_5_0_4.js";
import { T_5_0_5 } from "../U9_4_value-objects/T_5_0_5.js";
import { T_5_0_6 } from "../U9_4_value-objects/T_5_0_6.js";
import { T_5_0_7 } from "../U9_4_value-objects/T_5_0_7.js";
import { T_5_0_8 } from "../U9_4_value-objects/T_5_0_8.js";
import { T_5_0_9 } from "../U9_4_value-objects/T_5_0_9.js";
import { T_5_0_10 } from "../U9_4_value-objects/T_5_0_10.js";
import { T_5_0_11 } from "../U9_4_value-objects/T_5_0_11.js";
import { T_5_0_12 } from "../U9_4_value-objects/T_5_0_12.js";
import { T_5_0_13 } from "../U9_4_value-objects/T_5_0_13.js";
import type { S_1_0_X } from "../../U11_cache/S_1_0_X.js";
import { E_1_10 } from "../U9_5_events/E_1_10.js";
import { E_1_11 } from "../U9_5_events/E_1_11.js";
import { login as apiLogin } from '../../U3_api/P_2_api';
import type { LoginCredentialsDTO } from '../../U13_dto/P_1_DTO.js';


export class UserAuthService {
  private repository: S_1_0_X;

  constructor(repository: S_1_0_X) {
    this.repository = repository;
  }

  async D_1_10(
    credentials: LoginCredentialsDTO
  ): Promise<E_1_10 | E_1_11> {
    const { email, password, rememberMe } = credentials;
    console.log(`UserAuthService.D_1_10: 尝试邮箱/密码登录: ${email}`);

    let user: T_5_0_0 | null = null;
       try {
      // 1. 尝试从本地缓存加载用户
      user = await this.repository.getAggregate(email, T_5_0_0);
      // 2. 如果找到用户且本地密码匹配，直接登录
      if (user && user.password.value === password) {
        console.log(`UserAuthService.D_1_10: 本地密码验证成功，直接进行本地登录: ${email}`);
        // 使用本地缓存中的信息构造成功事件并返回
        return new E_1_10(
           user.authToken,
           user.userId,
           user.username,
           user.role,
           user.expiresAt,
           user.refreshToken
         );
      } else if (user) {
        console.warn(`UserAuthService.D_1_10: 本地找到用户记录 (${email}) 但密码不匹配，将尝试远程登录。`);
      } else {
        console.log(`UserAuthService.D_1_10: 本地未找到用户记录 (${email})，将尝试远程登录。`);
      }
    } catch (loadError) {
      console.warn(`UserAuthService.D_1_10: 加载用户聚合根失败 (可能为新用户或本地无记录): ${loadError}`);
    }

    try {
      const apiResponse = await apiLogin({ email, password });

      if (apiResponse.status < 0 || !apiResponse.userID) {
        const errorMessage = apiResponse.message || 'Login failed';
        console.error(`UserAuthService.D_1_10: Login failed for ${email}: ${errorMessage}`);
        return new E_1_11(errorMessage);
      } else {
        const userId = apiResponse.userID.toString();
        const authToken = apiResponse.authToken;

        const updatedUser = new T_5_0_0(
          new T_5_0_1(email),
          new T_5_0_2(password),
          new T_5_0_3(userId),
          new T_5_0_4(user?.username?.value || 'default_user'),
          new T_5_0_5(user?.role?.value || 'default_role'),
          new T_5_0_6(authToken),
          new T_5_0_7(user?.refreshToken?.value || 'default_refreshToken'),
          new T_5_0_8(user?.expiresAt?.value || Date.now() + 24*3600*1000),
          new T_5_0_9(rememberMe),
          new T_5_0_10(user?.firstName?.value || ''),
          new T_5_0_11(user?.lastName?.value || ''),
          new T_5_0_12(user?.phoneNumber?.value || ''),
          new T_5_0_13(rememberMe)
        );
        
        await this.repository.saveAggregate(updatedUser);
        console.log(`UserAuthService.D_1_10: Login successful for ${email}, UserID: ${userId}`);

        // ⭐【关键修复】在这里显式地将认证信息存入本地存储
        // 这确保了 auto_login_control 在下次启动时能找到它
        if (updatedUser.userId && updatedUser.userId.value) {
            uni.setStorageSync('funtime_user_auth_manual', {
                funTimeID: updatedUser.userId.value,
                authToken: updatedUser.authToken.value,
                expiresAt: updatedUser.expiresAt.value
            });
            console.log(`UserAuthService.D_1_10: 已将认证信息 (funTimeID) 存入本地存储 'auth' key.`);
        }

        return new E_1_10(
          updatedUser.authToken,
          updatedUser.userId,
          updatedUser.username,
          updatedUser.role,
          updatedUser.expiresAt,
          updatedUser.refreshToken
        );
      }
    } catch (error: any) {
      console.error(`UserAuthService.D_1_10: 邮箱/密码登录请求发生异常:`, error);
      return new E_1_11(error.message || '登录请求发生未知错误。');
    }
  }
}
