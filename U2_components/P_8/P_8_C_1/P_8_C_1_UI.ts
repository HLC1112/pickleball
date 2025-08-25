// U2_components/P_8/P_8_C_1/P_8_C_1_UI.ts
import { reactive, computed, CSSProperties } from 'vue';
import { IState } from './P_8_C_1_STATE';

export function useUi(state: IState) {
  const ui = reactive({
    buttonStyle: computed((): CSSProperties => ({
      position: 'absolute',
      left: '46.5px',
      top: '421px',
      width: '300px',
      height: '40px',
      lineHeight: '40px',
      borderRadius: '50px',
      backgroundColor: 'rgba(255,255,255,1)',
      color: 'rgba(195,0,0,1)',
      fontSize: '18px',
      textAlign: 'center',
      fontFamily: 'PingFangSC-regular',
      border: '1px solid rgba(187,187,187,1)',
      cursor: state.isDeleting ? 'wait' : 'pointer',
      opacity: state.isDeleting ? 0.7 : 1,
    })),
  });

  return { ui };
}