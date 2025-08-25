// U2_components/P_8/P_8_C_2/P_8_C_2_UI.ts
import { reactive, CSSProperties } from 'vue';

export function useUi() {
  const ui = reactive({
    buttonStyle: {
      position: 'absolute',
      left: '47px',
      top: '487px',
      width: '300px',
      height: '40px',
      lineHeight: '40px',
      borderRadius: '50px',
      backgroundColor: 'rgba(195,0,0,1)',
      color: 'rgba(255,255,255,1)',
      fontSize: '18px',
      textAlign: 'center',
      fontFamily: 'PingFangSC-regular',
      border: 'none',
      cursor: 'pointer',
    } as CSSProperties,
  });

  return { ui };
}