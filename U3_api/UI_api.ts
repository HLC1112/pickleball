// ===================================================================
// FILE: src/U3_api/UI_api.ts
// 职责: 通用 UI 相关 API
// 变更：改为统一黑色半透明小弹窗（不截断、自动消失、原文展示）
// ===================================================================
import { getWithToast, postWithToast } from './apiToast';
import type { PostAnswersRequestPayload, RestartQuestionsResponseDTO, AllSettingsQuestionsResponseDTO } from '../U13_dto/UI_DTO';

function logRequest(tag: string, url: string, payload?: any) {
  console.log(`[UI_api] ${tag} ${url}${payload ? ' with:' : ''}`, payload ?? '');
}
function logResponse(tag: string, url: string, resp: any, ms?: number) {
  console.log(`[UI_api] ${tag} ${url} ◀ Response${ms ? ` (${ms}ms)` : ''}:`, resp);
}
function logError(tag: string, url: string, err: any) {
  console.error(`[UI_api] ${tag} ${url} ✖ Error:`, err);
}

/** 获取“重新开始游戏”问题集（成功：小弹窗原文） */
export async function getRestartQuestions(): Promise<RestartQuestionsResponseDTO> {
  const endpoint = '/UI/Questions/restart';
  const started = Date.now();
  logRequest('GET', endpoint, { QSCode: 'restart' });
  try {
    const response = await getWithToast<RestartQuestionsResponseDTO>(
      endpoint,
      { QSCode: 'restart' },
      { mode: 'success' } // 黑色半透明小弹窗；不截断；自动消失
    );
    logResponse('GET', endpoint, response, Date.now() - started);
    return (response as any)?.Data ?? response;
  } catch (error) {
    logError('GET', endpoint, error);
    throw error;
  }
}

/** 获取 Allsettings（成功：小弹窗原文） */
export async function getAllSettingsQuestions(): Promise<AllSettingsQuestionsResponseDTO> {
  const endpoint = '/UI/Questions/Allsettings';
  const started = Date.now();
  logRequest('GET', endpoint);
  try {
    const response = await getWithToast<AllSettingsQuestionsResponseDTO>(
      endpoint,
      undefined,
      { mode: 'success' } // 黑色半透明小弹窗；不截断；自动消失
    );
    logResponse('GET', endpoint, response, Date.now() - started);
    return (response as any)?.Data ?? response;
  } catch (error) {
    logError('GET', endpoint, error);
    throw error;
  }
}

/** 提交设置答案（成功/失败：小弹窗原文） */
export async function postSettingAnswers(payload: PostAnswersRequestPayload): Promise<any> {
  const endpoint = '/UI/Answers';
  const started = Date.now();
  logRequest('POST', endpoint, payload);
  try {
    const response = await postWithToast<any>(
      endpoint,
      payload,
      { mode: 'auto' } // 成功/失败都弹；黑色半透明小弹窗；不截断；自动消失
    );
    const data = (response as any)?.Data ?? (response as any);
    logResponse('POST', endpoint, response, Date.now() - started);
    return data;
  } catch (error) {
    logError('POST', endpoint, error);
    throw error;
  }
}
