import { buildProps, definePropType } from './P_5_C_11_util';

export const propsDef = buildProps({
});

export const emits = ['onClick'];

export type Props = typeof propsDef;
export type Emits = (event: 'onClick') => void;