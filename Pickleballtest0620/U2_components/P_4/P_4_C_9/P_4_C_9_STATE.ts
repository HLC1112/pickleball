import { buildProps, definePropType } from './P_4_C_9_util';

export const propsDef = buildProps({
  teamName: {
    type: definePropType<string>(String),
    default: 'Blue Team',
  }
});

export type Props = typeof propsDef;