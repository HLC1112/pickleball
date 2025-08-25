// U2_components/P_6/P_6_C_4/P_6_C_4_STATE.ts
export interface Device {
  name: string;
  mac: string;
}

// STATE接口已更新
export interface IState {
  isScanning: boolean; // <-- 重命名以反映新功能
}

// PROPS接口已更新
export interface IProps {
  onClick?: () => void;
  // selectedDevices: Device[]; // <-- 此属性已移除
}

// 初始状态已更新
export const initialState: IState = {
  isScanning: false, // <-- 重命名以反映新功能
};