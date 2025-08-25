// U2_components/P_5/P_5_C_4/P_5_C_4_STATE.ts
export type Selection = 'Yes' | 'No';

export interface IState {
  currentSelection: Selection;
}

export interface IProps {
  currentValue?: Selection;
}

export const initialState: IState = {
  currentSelection: 'No',
};