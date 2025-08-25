
/*
 * 文件: U7_utils/errorReporter.ts (新文件)
 * 职责:
 * 1. 提供一个全局的、可重用的错误报告函数 `reportError`。
 * 2. 遵循您在流程图中定义的 API 规范，调用 `/App/Error` 端点。
 * 3. 自动通过 apiClient 包含所有必需的请求头。
*/
// U7_utils/errorReporter.ts

import { apiClient } from '../U3_api/apiClient';

interface ErrorPayload {
  module: string;
  errorMessage: string;
  stackTrace?: string;
}

/**
 * 向后端报告应用错误。
 * @param payload 包含错误信息的对象
 */
export async function reportError(payload: ErrorPayload): Promise<void> {
  console.error(`[Error Reporter] Reporting error for module: ${payload.module}`, payload);
  try {
    // 调用 apiClient.post，它会自动处理所有请求头和基础 URL
    await apiClient.post('/App/Error', {
      Module: payload.module,
      ErrorMessage: payload.errorMessage,
      StackTrace: payload.stackTrace || 'N/A',
    });
    console.log('[Error Reporter] Error reported successfully.');
  } catch (error) {
    // 即使错误报告本身失败，也只在控制台记录，以避免无限循环
    console.error('[Error Reporter] Failed to report error to the server:', error);
  }
}