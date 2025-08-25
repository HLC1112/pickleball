// U9_domain/U9_1_services/userRegistrationService.ts
/**
 * 用户注册领域服务，包含方法 D_1_11，实现“用户注册”场景的业务逻辑。
 *
 * 请求参数（基本类型）：
 * - firstName: 用户名字（string，对应 T_5_0_10）
 * - lastName: 用户姓氏（string，对应 T_5_0_11）
 * - email: 用户邮箱（string，对应 T_5_0_1）
 * - phoneNumber: 用户电话号码（string，对应 T_5_0_12）
 * - password: 用户密码（string，对应 T_5_0_2）
 * - confirmPassword: 用于密码确认（string，用于校验）
 * - rememberAccountAndPassword: 是否记住账号和密码（boolean，对应 T_5_0_13）
 *
 * 业务流程：
 * 1. 【加载】通过仓储加载聚合根，检查该邮箱是否已注册（本地预校验）。
 * 2. 【业务】调用聚合根静态方法 register，创建新的用户聚合根实例，并进行本地业务校验。
 * 3. 【远程注册】调用 P_1_api 封装的注册方法向远程服务器发送请求。
 * 4. 【保存】若远程注册成功，将包含远程分配 funTimeID 的新用户聚合根保存到本地仓储。
 * 5. 根据远程服务器返回的事件，返回成功事件 E_1_12 或失败事件 E_1_13。
 */
import type { S_1_0_X } from "../../U11_cache/S_1_0_X.js";
import { T_5_0_0 } from "../U9_2_aggregates/T_5_0_0.js";
import { T_5_0_3 } from "../U9_4_value-objects/T_5_0_3.js"; // 导入 T_5_0_3 用于更新 userId
import { E_1_12 } from "../U9_5_events/E_1_12.js";
import { E_1_13 } from "../U9_5_events/E_1_13.js";
// 导入 P_1_api 模块，用于封装远程 API 调用
import { registerUser } from '../../U3_api/P_1_api';
import type { DTO_P2C9_Register_I_1 } from '../../U13_dto/P_2_DTO';
import type { RegisterRequestDTO } from '../../U13_dto/P_2_DTO';

export class UserRegistrationService {
  private repository: S_1_0_X;

  constructor(repository: S_1_0_X) {
    this.repository = repository;
  }

  /**
   * D_1_11 用户注册领域服务方法
   * @param firstName - 用户名字（string，对应 T_5_0_10）
   * @param lastName - 用户姓氏（string，对应 T_5_0_11）
   * @param email - 用户邮箱（string，对应 T_5_0_1）
   * @param phoneNumber - 用户电话号码（string，对应 T_5_0_12）
   * @param password - 用户密码（string，对应 T_5_0_2）
   * @param confirmPassword - 用于校验密码一致性（string）
   * @param rememberAccountAndPassword - 是否记住账号和密码（boolean，对应 T_5_0_13）
   * @returns 注册成功事件 E_1_12 或注册失败事件 E_1_13
   */
  async D_1_11(
    formData: DTO_P2C9_Register_I_1
  ): Promise<E_1_12 | E_1_13> {
// 从 DTO 中解构出所需变量
    const {
        firstName,
        lastName,
        email,
        phoneNumber,
        password,
        confirmPassword,
        rememberAccountAndPassword
    } = formData;
  
    try {
      // 1. 【本地预校验】通过仓储根据邮箱获取已注册用户（如果不存在则返回 null）
      // 这可以在发起远程请求前，避免重复注册。
      const existingUser: T_5_0_0 | null = await this.repository.getAggregate(email, T_5_0_0);
      
      // 2. 【业务】调用聚合根静态方法 register 进行本地校验（如密码一致性，以及如果 existingUser 存在则抛出重复错误）
      // 该方法会返回一个新的用户聚合根实例
      const newUser = T_5_0_0.register(
        firstName,
        lastName,
        email,
        phoneNumber,
        password,
        confirmPassword,
        existingUser, // 传入现有用户进行重复检查
        rememberAccountAndPassword
      );

      // --- 【远程注册】通过 P_1_api 调用远程服务器的注册接口 ---
      console.log(`[UserRegistrationService] 准备通过 P_1_api 向远程服务器注册用户: ${email}`);
      const apiPayload: RegisterRequestDTO = {
        fName: firstName,
        lName: lastName,
        email: email,
        password: password,
        cellular: phoneNumber,
        refID: 0
      };

      // 调用封装在 P_1_api 中的 registerUser 函数
      const apiResponse = await registerUser(apiPayload);
      console.log("[UserRegistrationService] 从 P_1_api 收到远程注册响应:", apiResponse);

      // 3. 【处理远程响应并保存】根据 API 响应结果
      if (apiResponse.status < 0) { // 远程注册失败
  
  const errormessage = apiResponse.message || '远程服务器注册失败，原因未知。';
  console.error(`[UserRegistrationService] 远程注册失败 (${email}): ${errormessage}`);
  // 返回注册失败事件，携带远程服务器提供的错误信息
  return new E_1_13(errormessage);
      } else {

    const funTimeID = apiResponse.funTimeID || '1'; // 获取远程服务器分配的 funTimeID
const authToken = apiResponse.authToken || 'default_authToken'
  
    // 为了确保将远程生成的 funTimeID 关联到用户，我们创建一个新的 T_5_0_0 实例，
    // 保持其他属性不变，只更新 userId 为远程返回的值。
    const updatedUser = new T_5_0_0(
      newUser.email,
      newUser.password,
      new T_5_0_3(funTimeID), // 使用远程返回的 funTimeID 重新创建 userId Value Object
      newUser.username,
      newUser.role,
      new T_5_0_3(authToken),
      newUser.refreshToken,
      newUser.expiresAt,
      newUser.rememberMe,
      newUser.firstName,
      newUser.lastName,
      newUser.phoneNumber,
      newUser.rememberAccountPassword
    );
  
    // 4. 【保存】将包含远程 funTimeID 的新用户聚合根保存到本地仓储
    await this.repository.saveAggregate(updatedUser);
    console.log(`[UserRegistrationService] 用户 ${email} 已在远程服务器成功注册，并已在本地保存 funTimeID: ${funTimeID}`);
    
    // 返回注册成功事件，携带远程服务器提供的 userId
    return new E_1_12(updatedUser.userId);
  }
    } catch (error: any) {
      // 捕获所有在本地校验、聚合根创建或远程 API 调用中可能发生的错误
      console.error("[UserRegistrationService] 用户注册过程中发生错误:", error.message);
      return new E_1_13(error.message || "用户注册过程中发生意外错误。");
    }
  }
}