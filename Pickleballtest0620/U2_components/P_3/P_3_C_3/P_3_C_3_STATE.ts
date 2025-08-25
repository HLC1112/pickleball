// U2_components/P_3/P_3_C_3/P_3_C_3_STATE.ts
import type { PropType } from 'vue';

export interface Props {
  teams?: any[];
}

export const propsDef = {
  teams: {
    type: Array as PropType<any[]>,
    default: () => []
  },
};

export const emits = ['onSelect'];