// U2_components/P_5/P_5_C_9/P_5_C_9_UI.ts
import { reactive, computed, CSSProperties } from 'vue';
import { IState } from './P_5_C_9_STATE';

export function useUi(state: IState) {
  const ui = reactive({
    buttonStyle: computed((): CSSProperties => ({
      position: 'absolute',
      left: '143.5px',
      top: '690px',
      width: '100px',
      height: '40px',
      lineHeight: '40px',
      borderRadius: '25px',
      backgroundColor: 'rgba(0,0,0,1)',
      color: 'rgba(255,255,255,1)',
      fontSize: '25px',
      textAlign: 'center',
      fontFamily: 'PingFangSC-bold',
      border: 'none',
      cursor: state.isSaving ? 'wait' : 'pointer',
      opacity: state.isSaving ? 0.7 : 1,
    })),
  });

  return { ui };
}