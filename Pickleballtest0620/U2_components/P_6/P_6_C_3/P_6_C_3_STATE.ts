// U2_components/P_6/P_6_C_3/P_6_C_3_STATE.ts
export interface Device {
  name: string;
  mac: string;
}

export interface IState {
  availableDevices: Device[];
}

export interface IProps {
  devices?: Device[];
  onConnect?: (device: Device) => void;
}

export const initialState: IState = {
  availableDevices: [],
};