import { buildProps, definePropType } from './P_4_C_3_util';

export const propsDef = buildProps({
});

export const emits = ['onClick', 'reset_game'];

export type Props = typeof propsDef;
export type Emits = (event: 'onClick' | 'reset_game') => void;