// U2_components/P_3/P_3_C_6/P_3_C_6_STATE.ts
import type { PropType } from 'vue';

// The provided state.yaml appears inconsistent with the component's name and UI.
// A waiting component typically relies on a loading status rather than selector props.
// We will define props based on a more likely scenario for a loading component.
export interface Props {
  loading?: boolean;
  throttle?: number;
}

export const propsDef = {
  loading: {
    type: Boolean as PropType<boolean>,
    default: false,
  },
  throttle: {
    type: Number as PropType<number>,
    default: 0
  }
};

// The onSelect event is inconsistent with a waiting component.
export const emits = [];