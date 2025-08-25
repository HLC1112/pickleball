// U2_components/P_8/P_8_C_1/P_8_C_1_STATE.ts
export interface IState {
  isDeleting: boolean;
}

export interface IProps {
  onClick?: () => void;
}

export const initialState: IState = {
  isDeleting: false,
};