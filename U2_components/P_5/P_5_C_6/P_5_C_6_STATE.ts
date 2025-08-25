// ===================================================================
// FILE: src/U2_components/P_5/P_5_C_6/P_5_C_6_STATE.ts (已修改)
// ===================================================================
import type { QuestionDTO } from '@/U13_dto/UI_DTO';

export interface IState {
  isLocked: boolean;
}

export interface IProps {
  question: QuestionDTO;
  currentValue?: boolean | string;
}

export type Emits = (event: 'update:currentValue', value: string) => void;

export const initialState: IState = {
  isLocked: false,
};