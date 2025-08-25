// U2_components/P_3/P_3_C_4/P_3_C_4_STATE.ts
import type { PropType } from 'vue';

export interface Props {
  deviceStatus?: string;
  teamName?: string;
}

export const propsDef = {
  deviceStatus: {
    type: String as PropType<string>,
    default: 'Disconnected'
  },
  teamName: {
    type: String as PropType<string>,
    default: ''
  },
};

export const emits = ['listen_bluetooth_signal'];