import { buildProps, definePropType } from './P_4_C_13_util';

export const propsDef = buildProps({
  playerName: {
    type: definePropType<string>(String),
    default: 'Player 1',
  }
});

export type Props = typeof propsDef;