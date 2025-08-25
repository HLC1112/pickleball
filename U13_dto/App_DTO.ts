
/*
 * 文件: U13_dto/App_DTO.ts (新文件)
 * 职责:
 * 1. 为新的 App API 定义请求和响应的数据传输对象 (DTO)。
 * 2. 确保整个应用中的类型安全和一致性。
*/
// U13_dto/App_DTO.ts

// --- /App/CheckAppVersion ---
export interface CheckAppVersionRequest {
  version: string;
}

export interface CheckAppVersionResponse {
  status: number;
  message: string;
}

// --- /App/checkResourceVersion ---
export interface CheckResourceVersionRequest {
  currentResourceVersionID: number;
  currentVersionCode: string;
}

export interface CheckResourceVersionResponse {
  status: number;
  message: string;
  needDownload: 'Y' | 'N'; // 使用联合类型确保值的正确性
  resourceVersionID: number;
  versionCode: string;
  downloadUrl: string;
}