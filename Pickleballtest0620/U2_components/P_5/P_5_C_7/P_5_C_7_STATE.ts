// U2_components/P_5/P_5_C_7/P_5_C_7_STATE.ts
export interface IState {
  options: number[];
  currentValue: number | null;
  currentIndex: number;
  displayValue: string;
}

export interface IProps {
  currentValue?: number;
}

export const initialState: IState = {
  options: [],
  currentValue: null,
  currentIndex: -1,
  displayValue: '0%',
};