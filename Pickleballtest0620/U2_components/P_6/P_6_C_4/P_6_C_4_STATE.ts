// U2_components/P_6/P_6_C_4/P_6_C_4_STATE.ts
export interface Device {
  name: string;
  mac: string;
}

export interface IState {
  isConnecting: boolean;
}

export interface IProps {
  onClick?: () => void;
  selectedDevices: Device[];
}

export const initialState: IState = {
  isConnecting: false,
};