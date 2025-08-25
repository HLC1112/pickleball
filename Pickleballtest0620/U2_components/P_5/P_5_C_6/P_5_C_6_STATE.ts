// U2_components/P_5/P_5_C_6/P_5_C_6_STATE.ts
export interface IState {
  isLocked: boolean;
}

export interface IProps {
  currentValue?: boolean;
}

export const initialState: IState = {
  isLocked: true,
};