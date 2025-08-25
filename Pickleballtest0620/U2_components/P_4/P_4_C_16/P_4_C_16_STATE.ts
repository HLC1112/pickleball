import { buildProps, definePropType } from './P_4_C_16_util';

export const propsDef = buildProps({
  teamName: {
    type: definePropType<string>(String),
    default: 'Red Team',
  }
});

export type Props = typeof propsDef;