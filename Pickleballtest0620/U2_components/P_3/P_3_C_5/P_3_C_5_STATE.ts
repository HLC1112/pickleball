// U2_components/P_3/P_3_C_5/P_3_C_5_STATE.ts
import type { PropType } from 'vue';

// Inferred from component name and behavior of P_3_C_3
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