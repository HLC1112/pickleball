// U2_components/P_2/P_2_C_10/P_2_C_10_UI.ts
import { reactive, CSSProperties } from 'vue';

export function useUi() {
  const ui = reactive({
    style: {
      left: '70px',
      top: '762px',
      width: '100%',
      height: '20px',
      lineHeight: '19px',
      color: 'rgba(255,0,0,1)',
      fontSize: '13px',
      textAlign: 'left',
      fontFamily: 'PingFangSC-regular',
      zIndex: 3,
      position: 'absolute'
    } as CSSProperties,
  });

  return { ui };
}