// U2_components/P_7/P_7_C_1/P_7_C_1_STATE.ts
export interface IState {
  value: string;
}

export interface IProps {
  modelValue: string;
}

export const initialState: IState = {
  value: '',
};