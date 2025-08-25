/*
 * 文件: U3_api/App_api.ts
 * 职责:
 * 1. 封装与应用级别功能相关的 API 调用，例如版本检查。
 * 2. 遵循您的 API 文档规范。
*/
import type { CheckAppVersionRequest, CheckAppVersionResponse } from '../U13_dto/App_DTO';
import { postWithToast } from './apiToast';

/**
 * 检查应用版本
 * @param payload - 包含当前应用版本的对象
 * @returns 来自服务器的响应
 */
export async function checkAppVersion(payload: CheckAppVersionRequest): Promise<CheckAppVersionResponse> {
  console.log('[App_api] Calling /App/CheckAppVersion with:', payload);
  // 加载/检查类：成功提示一次（失败自然会提示）
  const response = await postWithToast<CheckAppVersionResponse>('/App/CheckAppVersion', payload, { mode: 'success' });
  return response as unknown as CheckAppVersionResponse;
}
