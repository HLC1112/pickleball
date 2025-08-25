// U2_components/P_6/P_6_C_5/P_6_C_5_UI.ts
import { reactive, CSSProperties } from 'vue';

export function useUi() {
  const ui = reactive({
    buttonStyle: {
      position: 'absolute',
      left: '147px',
      top: '747px',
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
      cursor: 'pointer',
    } as CSSProperties,
  });

  return { ui };
}