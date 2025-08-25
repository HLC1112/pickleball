/*
 * ===================================================================
 * 文件: U13_dto/ROC_DTO.ts (新文件)
 * BOK编码: APP.L2.CONTRACT.ROC.All.v1
 * 职责: 为所有 /v2/ROC/.. API 定义请求和响应的数据传输对象 (DTO)。
 * ===================================================================
*/
// U13_dto/ROC_DTO.ts

export interface RocInitResponseDTO {
  status: number;
  message: string;
}

export interface RocCheckRequestDTO {
  position: number; // 0 for left, 1 for right
  rocId: string;
}

export interface RocCheckResponseDTO {
  status: number;
  message: string;
  position: number;
  rocId: string;
  colorCode: string;
  playAudio: string;
}

export interface RocConnectRequestDTO {
  position: number;
  rocId: string;
}

export interface RocConnectResponseDTO {
  status: number;
  message: string;
  position: number;
}

export interface RocDisconnectRequestDTO {
  position: number;
  rocId: string;
}

export interface RocDisconnectResponseDTO {
  status: number;
  message: string;
}

export interface RocForgetRequestDTO {
  position: number;
  rocId: string;
}

export interface RocForgetResponseDTO {
  status: number;
  message: string;
}

export interface RocEventProcessRequestDTO {
  fromModule: string;
  gameID: number;
  inputCount: number;
  index: number;
  input: string;
}

export interface RocEventProcessResponseDTO {
  roC_Update: any;
  game_Update: any;
  status: number;
  message: string;
  UpdateItem?: 'Game' | 'ROC';
  GameID?: number;
  PlayAudio?: string;
}

export interface RocUpdateColorRequestDTO {
    position: number;
    colorCode: string;
}

export interface RocUpdateColorResponseDTO {
    status: number;
    message: string;
}

export interface ColorOptionDTO {
    color_ID?: number;
    colorId?: number;
    id?: number;
    colorCode?: string;
    code?: string;
    colorName?: string;
    name?: string;
}

export interface RocGetColorsResponseDTO {
    status: number;
    message: string;
    colors: ColorOptionDTO[];
}