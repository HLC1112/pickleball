// U2_components/P_5/P_5_C_8/P_5_C_8_STATE.ts
export interface IState {
  gameId: string | null;
}

export interface IProps {
  userId?: string;
}

export const initialState: IState = {
  gameId: null,
};