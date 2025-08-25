// src/U3_api/P_1_api.ts
import { postWithToast } from './apiToast';
import type { APIResponse } from './apiClient';
import type { RegisterRequestDTO } from '../U13_dto/P_2_DTO';

/**
 * 向 /auth/Register 发送注册请求（用户显式动作：成功/失败都提示）
 */
export async function registerUser(payload: RegisterRequestDTO): Promise<APIResponse> {
  console.log('[P_1_api] Calling /auth/Register API with:', payload);
  try {
    const response = await postWithToast<APIResponse>('/auth/Register', payload, { mode: 'auto' });
    console.log('[P_1_api] Received /auth/Register API response:', response);
    return response;
  } catch (error: any) {
    console.error('[P_1_api] Call to /auth/Register API failed:', error?.message);
    throw error;
  }
}
