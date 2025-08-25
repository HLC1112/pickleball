/**
 * @file src/U3_api/P_7_api.ts
 * @description 上传比赛成绩/开始新局 API 封装
 */
import { postWithToast } from './apiToast';
import type { UploadScoreDTO, StartNewGameRequestDTO, StartNewGameResponseDTO } from '../U13_dto/P_7_DTO';

/**
 * 上传成绩 (调用 /ROC/Uploadscore)
 * - 个别后端会出现“非 2xx 但 message 表示成功”的情况；为避免误导，先设为 silent。
 * - 如需展示，请在上层拿到返回/异常后自行判断后再 toast。
 */
export async function uploadScore(dto: UploadScoreDTO) {
  try {
    if (!dto.matchID) {
      throw new Error('上传分数失败：MatchID 不能为空');
    }
    console.log('[P_7_api] 调用 /ROC/Uploadscore 接口, dto:', dto);

    return await postWithToast('/ROC/Uploadscore', dto, { mode: 'silent' });
  } catch (error: any) {
    const errorMessage = error?.message || 'unknown error';
    // 若未来 apiClient 支持把错误体附加出来，这里可以识别“成功消息”并转为成功 toast
    if (errorMessage.includes('Upload Score Okay')) {
      console.warn('[P_7_api] Non-200 but server message indicates success. Treat as OK.', error);
      return { status: 0, message: 'Upload Score Okay' } as any;
    }
    throw error;
  }
}

/**
 * 开始一个新游戏（用户显式动作：成功/失败都提示）
 */
export async function startNewGame(params: StartNewGameRequestDTO): Promise<StartNewGameResponseDTO> {
  console.log(`[P_7_api] Calling POST /v2/ROCGame/StartNew with params:`, params);
  const response = await postWithToast('/ROCGame/StartNew', params, { mode: 'auto' });

  if ((response as any) && (response as any).gameID) {
    return response as StartNewGameResponseDTO;
  } else {
    throw new Error('API response for startNewGame was invalid or did not contain a gameID.');
  }
}
