// U2_components/P_5/P_5_C_10/P_5_C_10_STATE.ts
export interface IState {
  isLoading: boolean;
}

export interface IProps {
  onClick?: () => void;
}

export const initialState: IState = {
  isLoading: false,
};