// U2_components/P_5/P_5_C_10/P_5_C_10_UI.ts
import { reactive, computed, CSSProperties } from 'vue';
import { IState } from './P_5_C_10_STATE';

export function useUi(state: IState) {
  const ui = reactive({
    buttonStyle: computed((): CSSProperties => ({
      position: 'absolute',
      left: '159px',
      top: '755px',
      width: '70px',
      height: '27px',
      lineHeight: '25px',
      color: 'rgba(189,49,36,1)',
      fontSize: '18px',
      textAlign: 'center',
      fontFamily: 'PingFangSC-regular',
      cursor: state.isLoading ? 'wait' : 'pointer',
      opacity: state.isLoading ? 0.5 : 1,
      userSelect: 'none',
      textDecoration: 'underline',
    })),
  });

  return { ui };
}