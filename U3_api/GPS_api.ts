/*
 * 文件: U3_api/GPS_api.ts
 * 职责:
 * 1. 封装对 /v2/GPS/Update 端点的调用。
*/
import type { GPSUpdateRequestDTO, GPSUpdateResponseDTO } from '../U13_dto/GPS_DTO';
import { postWithToast } from './apiToast';

/**
 * 更新 GPS 位置（后台高频任务：仅失败提示，避免打扰）
 */
export async function updateGpsLocation(payload: GPSUpdateRequestDTO): Promise<GPSUpdateResponseDTO> {
  console.log('[GPS_api] Calling /GPS/Update with:', payload);
  const response = await postWithToast<GPSUpdateResponseDTO>('/GPS/Update', payload, { mode: 'error' });
  return response as unknown as GPSUpdateResponseDTO;
}
