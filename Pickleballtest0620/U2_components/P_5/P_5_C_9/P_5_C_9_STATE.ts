// U2_components/P_5/P_5_C_9/P_5_C_9_state.ts
export interface IState {
  isSaving: boolean;
}

export interface IProps {
  onClick?: () => void;
}

export const initialState: IState = {
  isSaving: false,
};