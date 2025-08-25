// U9_domain/U9_2_aggregates/T_5_0_0.ts
// 用户聚合根 - 编码 T_5_0_0
// --------------------------------------------------------------
// 字段说明：
//   T_5_0_1 邮箱
//   T_5_0_2 密码
//   T_5_0_3 用户ID
//   T_5_0_4 用户名
//   T_5_0_5 用户角色
//   T_5_0_6 认证令牌
//   T_5_0_7 刷新令牌
//   T_5_0_8 过期时间
//   T_5_0_9 记住我
//   T_5_0_10 名
//   T_5_0_11 姓
//   T_5_0_12 电话号码
//   T_5_0_13 记住账号和密码
// --------------------------------------------------------------

import { T_5_0_1 } from "../U9_4_value-objects/T_5_0_1.js"; // 邮箱
import { T_5_0_2 } from "../U9_4_value-objects/T_5_0_2.js"; // 密码
import { T_5_0_3 } from "../U9_4_value-objects/T_5_0_3.js"; // 用户ID
import { T_5_0_4 } from "../U9_4_value-objects/T_5_0_4.js"; // 用户名
import { T_5_0_5 } from "../U9_4_value-objects/T_5_0_5.js"; // 用户角色
import { T_5_0_6 } from "../U9_4_value-objects/T_5_0_6.js"; // 认证令牌
import { T_5_0_7 } from "../U9_4_value-objects/T_5_0_7.js"; // 刷新令牌
import { T_5_0_8 } from "../U9_4_value-objects/T_5_0_8.js"; // 过期时间
import { T_5_0_9 } from "../U9_4_value-objects/T_5_0_9.js"; // 记住我
import { T_5_0_10 } from "../U9_4_value-objects/T_5_0_10.js"; // 名
import { T_5_0_11 } from "../U9_4_value-objects/T_5_0_11.js"; // 姓
import { T_5_0_12 } from "../U9_4_value-objects/T_5_0_12.js"; // 电话号码
import { T_5_0_13 } from "../U9_4_value-objects/T_5_0_13.js"; // 记住账号和密码

// 引入登录成功事件类型 E_1_10（用于登录成功返回）
// 注意：失败事件现更名为 E_1_11
import { E_1_10 } from "../U9_5_events/E_1_10.js";

// 模拟工具方法：生成 token 与过期时间（可根据实际业务替换实现）
function generateAuthToken(): string {
  return "generated_auth_token";
}
function generateRefreshToken(): string {
  return "generated_refresh_token";
}
function calculateExpirationTime(remember: boolean): number {
  // 如果选择记住，则有效时间更长，例如 7 天；否则 1 天（单位：毫秒）
  return remember ? 7 * 24 * 60 * 60 * 1000 : 24 * 60 * 60 * 1000;
}

export class T_5_0_0 {
  // 用户基本信息
  readonly email: T_5_0_1;
  readonly password: T_5_0_2;
  readonly userId: T_5_0_3;
  readonly username: T_5_0_4;
  readonly role: T_5_0_5;
  // 登录后更新的认证相关数据
  authToken: T_5_0_6;
  refreshToken: T_5_0_7;
  expiresAt: T_5_0_8;
  readonly rememberMe: T_5_0_9;
  readonly firstName: T_5_0_10;
  readonly lastName: T_5_0_11;
  readonly phoneNumber: T_5_0_12;
  readonly rememberAccountPassword: T_5_0_13;

  constructor(
    email: T_5_0_1,
    password: T_5_0_2,
    userId: T_5_0_3,
    username: T_5_0_4,
    role: T_5_0_5,
    authToken: T_5_0_6,
    refreshToken: T_5_0_7,
    expiresAt: T_5_0_8,
    rememberMe: T_5_0_9,
    firstName: T_5_0_10,
    lastName: T_5_0_11,
    phoneNumber: T_5_0_12,
    rememberAccountPassword: T_5_0_13
  ) {
    this.email = email;
    this.password = password;
    this.userId = userId;
    this.username = username;
    this.role = role;
    this.authToken = authToken;
    this.refreshToken = refreshToken;
    this.expiresAt = expiresAt;
    this.rememberMe = rememberMe;
    this.firstName = firstName;
    this.lastName = lastName;
    this.phoneNumber = phoneNumber;
    this.rememberAccountPassword = rememberAccountPassword;
  }

  /**
   * 聚合根静态工厂方法：注册新用户并进行必要校验
   * @param firstName - 用户名字 (string，对应 T_5_0_10)
   * @param lastName - 用户姓氏 (string，对应 T_5_0_11)
   * @param email - 用户邮箱 (string，对应 T_5_0_1)
   * @param phoneNumber - 用户电话号码 (string，对应 T_5_0_12)
   * @param password - 用户密码 (string，对应 T_5_0_2)
   * @param confirmPassword - 用于校验密码一致性 (string)
   * @param existingUser - 通过仓储加载到的聚合根实例（若已存在则为非 null）
   * @param rememberAccountAndPassword - 是否记住账号和密码 (boolean，对应 T_5_0_13)
   * @returns 新创建的用户聚合根 T_5_0_0 实例
   * @throws Error 如果密码不一致、邮箱格式不正确或邮箱已注册时抛出异常
   */
  public static register(
    firstName: string,
    lastName: string,
    email: string,
    phoneNumber: string,
    password: string,
    confirmPassword: string,
    existingUser: T_5_0_0 | null,
    rememberAccountAndPassword: boolean
  ): T_5_0_0 {
    // 【校验】密码一致性检查
    if (password !== confirmPassword) {
      throw new Error("密码与确认密码不一致");
    }
    // 【校验】邮箱格式检查（简单正则校验）
    const emailRegex = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
    if (!emailRegex.test(email)) {
      throw new Error("邮箱格式不正确");
    }
    // 【检测】邮箱重复检查（已有用户）
    if (existingUser) {
      throw new Error("该邮箱已被注册");
    }
    // 构造各个值对象
    const t_email = new T_5_0_1(email);
    const t_password = new T_5_0_2(password);
    const t_userId = new T_5_0_3(T_5_0_0.generateUserId());
    const t_username = new T_5_0_4(`${firstName} ${lastName}`);
    const t_role = new T_5_0_5("user");
    const t_authToken = new T_5_0_6("");
    const t_refreshToken = new T_5_0_7("");
    const t_expiresAt = new T_5_0_8(0);
    const t_rememberMe = new T_5_0_9(false);
    const t_firstName = new T_5_0_10(firstName);
    const t_lastName = new T_5_0_11(lastName);
    const t_phoneNumber = new T_5_0_12(phoneNumber);
    const t_rememberAccountPassword = new T_5_0_13(rememberAccountAndPassword);

    return new T_5_0_0(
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
  }

  // 内部辅助方法：生成新用户ID，可替换为 UUID 或其他生成机制
  private static generateUserId(): string {
    return Math.random().toString(36).substring(2, 10);
  }

  /**
   * 用户登录业务方法（S1_T_5_0_0 验证），接收值对象参数。
   * @param inputPassword - 请求的密码（值对象 T_5_0_2）
   * @param inputRememberMe - 请求记住状态（值对象 T_5_0_9）
   * @returns 登录成功领域事件 E_1_10
   * @throws Error 当密码验证失败时抛出异常
   */
  authenticate(inputPassword: T_5_0_2, inputRememberMe: T_5_0_9): E_1_10 {
    if (this.password.value !== inputPassword.value) {
      throw new Error("密码不正确");
    }
    const newAuthToken = generateAuthToken();
    const newRefreshToken = generateRefreshToken();
    const newExpirationTime = calculateExpirationTime(inputRememberMe.value);
    this.authToken = new T_5_0_6(newAuthToken);
    this.refreshToken = new T_5_0_7(newRefreshToken);
    this.expiresAt = new T_5_0_8(newExpirationTime);
    return new E_1_10(
      new T_5_0_6(newAuthToken),
      this.userId,
      this.username,
      this.role,
      new T_5_0_8(newExpirationTime),
      new T_5_0_7(newRefreshToken)
    );
  }

  /**
   * 用户登录包装方法，接受基本类型参数，
   * 内部构造相应值对象后调用 authenticate() 方法。
   * @param inputPassword - 请求密码 (string)
   * @param inputRememberMe - 请求记住状态 (boolean)
   * @returns 登录成功领域事件 E_1_10
   */
  authenticatePlain(inputPassword: string, inputRememberMe: boolean): E_1_10 {
    return this.authenticate(
      new T_5_0_2(inputPassword),
      new T_5_0_9(inputRememberMe)
    );
  }
}
