// src/U3_api/P_2_api.ts
import { postWithToast } from './apiToast';
import type {
  LoginRequestDTO,
  LoginResponseDTO,
  FastLoginResponse,
  GoogleLoginRequestDTO,
  FastLoginRequestDTO
} from '../U13_dto/P_1_DTO'; // 使用已定义的 FastLoginRequestDTO，不再本地重复声明

/**
 * 现有用户登录（用户显式动作：成功/失败都提示）
 */
export async function login (payload: LoginRequestDTO): Promise<LoginResponseDTO> {
  if (!payload.email || !payload.password) {
    throw new Error('Email 和 Password 不能为空');
  }
  const maskedPwd = '*'.repeat(Math.min(payload.password.length, 3));
  console.log('[Login API] Calling /auth/Login', { Email: payload.email, Password: maskedPwd });

  const response = await postWithToast<LoginResponseDTO>(
    '/auth/Login',
    { Email: payload.email, Password: payload.password },
    { mode: 'auto' }
  );
  return response as unknown as LoginResponseDTO;
}

/**
 * 快速登录
 * - 按客户要求，启动时若有 token/userId 也要 FastLogin（可能高频）
 * - 这里默认 auto（成功/失败都提示）；若觉得吵，可在调用方改为 {mode:'error'}
 */
export async function fastLogin(payload?: FastLoginRequestDTO): Promise<FastLoginResponse> {
  console.log('[Auth_api] Calling /auth/FastLogin');

  // 这里不再从本地存储读取；apiClient 会从存储注入到 Header。
  const body: Record<string, any> = {};
  if (payload?.authToken) body.authToken = payload.authToken;
  if (payload?.userID)    body.userID    = payload.userID;

  const resp = await postWithToast('/auth/FastLogin', body, { mode: 'auto' });

  const top = (resp as any) ?? {};
  const dat = (resp as any)?.Data ?? {};
  
  const get = <T=any>(k: string): T | undefined => (top[k] !== undefined ? top[k] : dat[k]);
  return {
    status:    Number(get('status') ?? 0),
    message:   get('message') ?? '',
    authToken: get('authToken') ?? get('token') ?? '',
    userID:    get('userID') ?? get('userId') ?? get('funTimeID') ?? get('FunTimeID') ?? '',
    fName:     get('fName') ?? '',
    lName:     get('lName') ?? '',
    displayAs: get('displayAs') ?? ''
  };
}

/**
 * Google 登录（用户显式动作：成功/失败都提示）
 */
export async function loginWithGoogle(payload: GoogleLoginRequestDTO): Promise<LoginResponseDTO> {
  console.log('[Auth_api] Calling /auth/Other/Google...');
  const response = await postWithToast<LoginResponseDTO>(
    '/auth/Other/Google',
    { IdToken: (payload as any).idToken },
    { mode: 'auto' }
  );
  return response as unknown as LoginResponseDTO;
}
