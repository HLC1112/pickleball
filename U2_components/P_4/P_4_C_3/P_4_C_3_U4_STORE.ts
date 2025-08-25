import { buildProps } from './P_4_C_3_util';
import type { QuestionDTO } from '@/U13_dto/UI_DTO';

export const propsDef = buildProps({
});

// 【修改】定义组件向外触发的事件
export const emits = ['onClick', 'questions-loaded'];

export type Props = typeof propsDef;
export type Emits = (event: 'onClick' | 'questions-loaded', payload?: QuestionDTO[]) => void;