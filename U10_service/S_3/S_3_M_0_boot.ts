/*
 * 文件: U10_service/S_3/S_3_M_0_boot.ts (新文件)
 * 职责:
 * 1. 提供一个启动函数，用于在应用启动时激活GPS服务。
*/
// U10_service/S_3/S_3_M_0_boot.ts

import { watchGameIdAndReportLocation } from './S_3_M_1_control';

/**
 * 启动 GPS 服务
 * 这个函数应该在 App.vue 的 onLaunch 中被调用。
 */
export function bootGpsService() {
    console.log('[S3_Boot] Starting GPS Service boot sequence...');
    watchGameIdAndReportLocation();
    console.log('[S3_Boot] GPS Service is now watching for GameID changes.');
}