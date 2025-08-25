// U9_domain/U9_5_events/E_1_12.ts
/**
 * E_1_12: 用户注册成功事件
 * 包含字段：
 *   用户ID (T_5_0_3, String)
 */
// U9_domain/U9_5_events/E_1_12.ts
/**
 * E_1_12: 用户注册成功事件
 * 包含字段：
 *   用户ID (T_5_0_3, String)
 */
import type { T_5_0_3 } from "../U9_4_value-objects/T_5_0_3.js";
export class E_1_12 {
  readonly userId: T_5_0_3;
	authToken: any;
  constructor(userId: T_5_0_3) {
    this.userId = userId;
  }
}
