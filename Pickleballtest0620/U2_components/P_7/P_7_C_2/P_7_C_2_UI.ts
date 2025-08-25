// U2_components/P_7/P_7_C_2/P_7_C_2_UI.ts
import { reactive, computed, CSSProperties, ComputedRef } from 'vue';

export function useUi(computedProps: { isDisabled: ComputedRef<boolean> }) {
  const ui = reactive({
    buttonStyle: computed((): CSSProperties => ({
        position: 'absolute',
        left: '51px',
        top: '510px',
        width: '300px',
        height: '40px',
        lineHeight: '40px',
        borderRadius: '50px',
        background: 'linear-gradient(180deg, rgba(67,214,215,1) 0%,rgba(17,116,117,1) 100%)',
        color: 'rgba(255,255,255,1)',
        fontSize: '18px',
        textAlign: 'center',
        fontFamily: 'PingFangSC-regular',
        border: 'none',
        cursor: computedProps.isDisabled.value ? 'not-allowed' : 'pointer',
        opacity: computedProps.isDisabled.value ? 0.6 : 1,
    })),
  });

  return { ui };
}