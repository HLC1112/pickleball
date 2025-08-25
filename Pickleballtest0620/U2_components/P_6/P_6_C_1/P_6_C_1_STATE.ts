export interface IState {
  isConnected: boolean;
  macAddress: string | null;
}
export interface IProps {
  deviceId: 'leftDevice' | 'rightDevice';
}
