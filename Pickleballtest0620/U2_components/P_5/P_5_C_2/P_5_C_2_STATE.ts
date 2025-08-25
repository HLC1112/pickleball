// U2_components/P_5/P_5_C_2/P_5_C_2_STATE.ts
export interface IState {
  options: number[];
  currentValue: number | null;
  currentIndex: number;
}

export interface IProps {
  currentValue?: number;
}

export const initialState: IState = {
  options: [],
  currentValue: null,
  currentIndex: -1,
};