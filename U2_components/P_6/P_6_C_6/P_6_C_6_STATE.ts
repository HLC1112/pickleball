// U2_components/P_6/P_6_C_6/P_6_C_6_STATE.ts
import type { PropType } from 'vue';

export interface Props {
  deviceSide?: 'left' | 'right';
}

export const propsDef = {
  deviceSide: {
    type: String as PropType<'left' | 'right'>,
    required: false,
    default: 'left',
  },
};
