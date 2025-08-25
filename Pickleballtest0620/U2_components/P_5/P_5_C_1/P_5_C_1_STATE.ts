// U2_components/P_5/P_5_C_1/P_5_C_1_STATE.ts
export interface IState {
  isMenuOpen: boolean;
  options: string[];
  currentValue: string | null;
}

export interface IProps {
  currentValue?: string;
}

export const initialState: IState = {
  isMenuOpen: false,
  options: [],
  currentValue: null,
};