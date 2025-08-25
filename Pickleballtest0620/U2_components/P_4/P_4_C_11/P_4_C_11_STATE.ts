import { buildProps, definePropType } from './P_4_C_11_util';

export const propsDef = buildProps({
  hasBall: {
    type: definePropType<boolean>(Boolean),
    default: false,
  }
});

export const emits = ['listen_possession'];

export type Props = typeof propsDef;
export type Emits = (event: 'listen_possession', hasBall: boolean) => void;