import { buildProps } from './P_4_C_3_util';
import type { QuestionDTO } from '@/U13_dto/UI_DTO';

/**
 * 当前组件无 props，这里保留空定义以防后续扩展（不在 .vue 中使用 defineProps）
 */
export const propsDef = buildProps({});

/**
 * 仅导出“类型版 Emits”——在 .vue 中使用 defineEmits<Emits>()。
 * 不再导出 const emits（运行时数组），避免再次引发宏/运行时重名问题。
 */
export type Emits = {
  (event: 'onClick'): void;
  (event: 'questions-loaded', payload: QuestionDTO[]): void;
};
