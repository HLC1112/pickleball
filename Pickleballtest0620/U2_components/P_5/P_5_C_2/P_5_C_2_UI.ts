// U2_components/P_5/P_5_C_2/P_5_C_2_UI.ts
import { reactive, CSSProperties } from 'vue';

export function useUi() {
  const ui = reactive({
    containerStyle: {
      position: 'absolute',
      left: '193.5px',
      top: '231px',
      width: '153px',
      height: '46px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      backgroundColor: 'rgba(255,255,255,1)',
      borderRadius: '10px',
      border: '1px solid rgba(187,187,187,1)',
      fontFamily: 'PingFangSC-regular',
      fontSize: '18px',
      color: 'rgba(16,16,16,1)',
      textAlign: 'center',
      userSelect: 'none',
    } as CSSProperties,
    buttonStyle: {
      flex: '1',
      cursor: 'pointer',
      lineHeight: '46px',
    } as CSSProperties,
    valueStyle: {
      flex: '1',
      lineHeight: '46px',
      borderLeft: '1px solid rgba(187,187,187,1)',
      borderRight: '1px solid rgba(187,187,187,1)',
    } as CSSProperties,
  });

  return { ui };
}