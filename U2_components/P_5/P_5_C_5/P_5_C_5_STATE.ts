// ===================================================================
// FILE: src/U2_components/P_5/P_5_C_5/P_5_C_5_STATE.ts (已修改)
// ===================================================================
import type { QuestionDTO } from '@/U13_dto/UI_DTO';

export interface IState {}

export interface IProps {
  question: QuestionDTO;
  currentValue?: string | number;
}

export type Emits = (event: 'update:currentValue', value: string | number) => void;

export const initialState: IState = {};