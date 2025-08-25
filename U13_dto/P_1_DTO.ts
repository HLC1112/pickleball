/**
 * @file U13_dto_P_1_DTO.ts
 * @description 定义用于用户认证的数据传输对象 (DTO)，包括请求和响应。
 */

// --- 请求 DTO ---

export interface LoginCredentialsDTO {
    email: string;
    password: string;
    rememberMe: boolean;
}

/**
 * 登录 API 请求 DTO
 */
export interface LoginRequestDTO {
  email: string;
  password: string;
}

/**
 * 登录 API 响应 DTO
 */
export interface LoginResponseDTO {
  status: number;
  message: string;
  authToken: string;
  userID: string;
  // 添加一个可选的 error 属性以处理失败情况
  error?: string; 
}

/**
 * 快速登录 API 请求 DTO
 */
export interface FastLoginRequestDTO {
  authToken?: string;
  userID?: string | number;
}

export interface FastLoginResponse {
  lName: any;
  fName: any;
  displayAs: string;
  status: number;
  message: string;
  authToken: string;
  userID: string;
}

// --- /auth/0ther/Google ---
export interface GoogleLoginRequestDTO {
  idToken: any;
}
