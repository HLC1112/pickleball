// U2_components/P_5/P_5_C_5/P_5_C_5_STATE.ts
export interface IState {
  options: string[];
  currentValue: string | null;
  currentIndex: number;
}

export interface IProps {
  currentValue?: string;
}

export const initialState: IState = {
  options: [],
  currentValue: null,
  currentIndex: -1,
};