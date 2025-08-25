export interface IState {
  isConnected: boolean;
  macAddress: string | null;
}
export interface IProps {
  // 类型现在是 'leftDevice' 或 'rightDevice'
  deviceId: 'leftDevice' | 'rightDevice';
}
