import { buildProps, definePropType } from './P_4_C_14_util';

export const propsDef = buildProps({
  playerName: {
    type: definePropType<string>(String),
    default: 'Player 2',
  }
});

export type Props = typeof propsDef;