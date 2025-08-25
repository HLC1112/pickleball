import { buildProps, definePropType } from './P_4_C_21_util';

export const propsDef = buildProps({
});

export const emits = ['onClick'];

export type Props = typeof propsDef;
export type Emits = (event: 'onClick') => void;