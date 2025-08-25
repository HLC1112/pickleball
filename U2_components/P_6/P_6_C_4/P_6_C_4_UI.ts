// U2_components/P_6/P_6_C_4/P_6_C_4_UI.ts
import { reactive, computed, CSSProperties, ComputedRef } from 'vue';
import { IState } from './P_6_C_4_STATE';

export function useUi(state: IState, computedProps: { isDisabled: ComputedRef<boolean> }) {
  const ui = reactive({
    buttonStyle: computed((): CSSProperties => ({
      width: '100%',
      minHeight: '48px',
      backgroundColor: computedProps.isDisabled.value ? '#9ca3af' : '#2563eb',
      color: '#ffffff',
      fontSize: '16px',
      fontWeight: 700,
      padding: '12px 16px',
      borderRadius: '10px',
      border: 'none',
      cursor: computedProps.isDisabled.value ? 'not-allowed' : 'pointer',
      opacity: computedProps.isDisabled.value ? 0.6 : 1,
      transition: 'all 0.15s ease-in-out',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      boxShadow: '0 4px 10px rgba(0,0,0,0.08)',
      boxSizing: 'border-box',
    })),
  });
  return { ui };
}
