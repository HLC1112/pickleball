/*
 * 文件: U13_dto/GPS_DTO.ts (新文件)
 * 职责:
 * 1. 为 GPS 更新 API 定义请求和响应的数据传输对象 (DTO)。
*/
// U13_dto/GPS_DTO.ts

export interface GPSUpdateRequestDTO {
  lat: number;
  lng: number;
}

export interface GPSUpdateResponseDTO {
  status: number;
  message: string;
  // requestHeader is part of the example but might not be needed in the DTO itself
  // as it's for informational purposes in the response.
}