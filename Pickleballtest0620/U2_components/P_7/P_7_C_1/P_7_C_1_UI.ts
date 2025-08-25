// U2_components/P_7/P_7_C_1/P_7_C_1_UI.ts
import { reactive, CSSProperties } from 'vue';

export function useUi() {
  const ui = reactive({
    placeholder: '*Please enter your order id',
    containerStyle: {
      position: 'absolute',
      left: '15px',
      top: '402.01px',
      width: '363px',
      height: '47.93px',
      backgroundColor: 'rgba(206,140,73,1)',
      border: '1px solid rgba(255,255,255,1)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    } as CSSProperties,
    inputStyle: {
        width: '100%',
        height: '100%',
        background: 'transparent',
        border: 'none',
        outline: 'none',
        color: 'rgba(255,255,255,1)',
        fontSize: '15px',
        textAlign: 'center',
        fontFamily: 'PingFangSC-regular',
    } as CSSProperties,
  });

  return { ui };
}