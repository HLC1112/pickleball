// U2_components/P_3/P_3_C_7/P_3_C_7_STATE.ts
import type { PropType } from 'vue';

export interface Props {
  disabled?: boolean;
}

export const propsDef = {
  disabled: {
    type: Boolean as PropType<boolean>,
    default: false,
  },
};

export const emits = ['onClick', 'save_connection_info'];