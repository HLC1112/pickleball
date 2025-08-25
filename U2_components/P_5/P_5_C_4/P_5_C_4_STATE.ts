// ===================================================================
// FILE: src/U2_components/P_5/P_5_C_4/P_5_C_4_STATE.ts (已修改)
// ===================================================================
import type { QuestionDTO } from '@/U13_dto/UI_DTO';

export type Selection = 'y' | 'n';

export interface IState {
  currentSelection: Selection;
}

export interface IProps {
  question: QuestionDTO;
  currentValue?: Selection | boolean | string;
}

export type Emits = (event: 'update:currentValue', value: Selection) => void;

export const initialState: IState = {
  currentSelection: 'n',
};