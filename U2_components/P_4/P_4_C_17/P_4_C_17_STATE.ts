import { buildProps, definePropType } from './P_4_C_17_util';

export const propsDef = buildProps({
  score: {
    type: definePropType<number>(Number),
    default: 0,
  }
});

export const emits = ['listen_score'];

export type Props = typeof propsDef;
export type Emits = (event: 'listen_score', score: number) => void;