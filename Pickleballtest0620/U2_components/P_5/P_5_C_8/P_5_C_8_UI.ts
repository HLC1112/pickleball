// U2_components/P_5/P_5_C_8/P_5_C_8_UI.ts
import { reactive, CSSProperties } from 'vue';

export function useUi() {
  const ui = reactive({
    displayBoxStyle: {
      position: 'absolute',
      left: '194px',
      top: '612px',
      width: '153px',
      height: '46px',
      lineHeight: '46px',
      borderRadius: '10px',
      backgroundColor: 'rgba(239,239,239,1)',
      color: 'rgba(16,16,16,1)',
      fontSize: '18px',
      textAlign: 'center',
      fontFamily: 'PingFangSC-regular',
      border: '1px solid rgba(187,187,187,1)',
      userSelect: 'none',
    } as CSSProperties,
  });

  return { ui };
}