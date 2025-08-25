import type { PropType, ComponentObjectPropsOptions } from 'vue';
import type { QuestionDTO } from '@/U13_dto/UI_DTO';

/** 以 answerCode 原样存储（例如 'y' / 'n'） */
export interface UserAnswers {
  [questionCode: string]: string;
}

/** 组件 props（供 defineProps<...>() 使用） */
export interface RestartModalProps {
  isVisible: boolean;
  questions: QuestionDTO[];
}

/** 运行时 props 选项对象（如需在别处使用校验） */
export const propsDef = {
  isVisible: {
    type: Boolean as PropType<boolean>,
    required: true,
  },
  questions: {
    type: Array as PropType<QuestionDTO[]>,
    required: true,
  },
} as const satisfies ComponentObjectPropsOptions;

/** emits 校验对象 */
export const emitsDef = {
  submit: (payload: UserAnswers) => payload != null && typeof payload === 'object',
  close: () => true,
  'update:isVisible': (v: boolean) => typeof v === 'boolean',
} as const;

/** 正确的 emit 重载签名 */
export type Emits = {
  (e: 'submit', payload: UserAnswers): void;
  (e: 'close'): void;
  (e: 'update:isVisible', v: boolean): void;
};
