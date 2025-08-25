// U2_components/P_6/P_6_C_4/P_6_C_4_UI.ts
import { reactive, computed, CSSProperties, ComputedRef } from 'vue';
import { IState } from './P_6_C_4_STATE';

export function useUi(state: IState, computedProps: { isDisabled: ComputedRef<boolean> }) {
  const ui = reactive({
    buttonStyle: computed((): CSSProperties => ({
      position: 'absolute',
      left: '46.5px',
      top: '657px',
      width: '300px',
      height: '46px',
      lineHeight: '46px',
      borderRadius: '10px',
      backgroundColor: computedProps.isDisabled.value ? 'rgba(206,206,206,1)' : 'rgba(0,122,255,1)',
      color: computedProps.isDisabled.value ? 'rgba(16,16,16,1)' : 'rgba(255,255,255,1)',
      fontSize: '18px',
      textAlign: 'center',
      fontFamily: 'PingFangSC-regular',
      border: '1px solid rgba(0,0,0,1)',
      cursor: computedProps.isDisabled.value ? 'not-allowed' : 'pointer',
      opacity: computedProps.isDisabled.value ? 0.6 : 1,
      transition: 'background-color 0.3s, color 0.3s, opacity 0.3s',
    })),
  });

  return { ui };
}