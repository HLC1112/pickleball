// U9_domain/U9_5_events/E_1_10.ts
/**
 * E_1_10: 用户登录成功事件
 * 包含的字段：
 *   认证令牌 (T_5_0_6)
 *   用户ID (T_5_0_3)
 *   用户名 (T_5_0_4)
 *   用户角色 (T_5_0_5)
 *   过期时间 (T_5_0_8)
 *   刷新令牌 (T_5_0_7)
 */
import type { T_5_0_6 } from "../U9_4_value-objects/T_5_0_6.js"; // 认证令牌
import type { T_5_0_3 } from "../U9_4_value-objects/T_5_0_3.js"; // 用户ID
 // 用户ID
import type { T_5_0_4 } from "../U9_4_value-objects/T_5_0_4.js"; // 用户名
import type { T_5_0_5 } from "../U9_4_value-objects/T_5_0_5.js"; // 用户角色
import type { T_5_0_8 } from "../U9_4_value-objects/T_5_0_8.js"; // 过期时间
import type { T_5_0_7 } from "../U9_4_value-objects/T_5_0_7.js"; // 刷新令牌

export class E_1_10 {
  readonly userId: T_5_0_3;
  readonly authToken: T_5_0_6;
  readonly userName: T_5_0_4;
  readonly userRoles: T_5_0_5;
  readonly expirationTime: T_5_0_8;
  readonly refreshToken: T_5_0_7;

  constructor(
    authToken: T_5_0_6,
    userId: T_5_0_3,
    userName: T_5_0_4,
    userRoles: T_5_0_5,
    expirationTime: T_5_0_8,
    refreshToken: T_5_0_7
  ) {
    this.authToken = authToken;
    this.userId = userId;
    this.userName = userName;
    this.userRoles = userRoles;
    this.expirationTime = expirationTime;
    this.refreshToken = refreshToken;
  }
}
