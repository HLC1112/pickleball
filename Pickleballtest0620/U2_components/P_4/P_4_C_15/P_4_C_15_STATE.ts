import { buildProps, definePropType } from './P_4_C_15_util';

export const propsDef = buildProps({
  batteryLevel: {
    type: definePropType<number>(Number),
    default: 100,
    validator: (val: number) => val >= 0 && val <= 100,
  }
});

export const emits = ['listen_device_battery'];

export type Props = typeof propsDef;
export type Emits = (event: 'listen_device_battery', level: number) => void;