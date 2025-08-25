import { buildProps, definePropType } from './P_4_C_20_util';

export const propsDef = buildProps({
});

export const emits = ['onClick'];

export type Props = typeof propsDef;
export type Emits = (event: 'onClick') => void;