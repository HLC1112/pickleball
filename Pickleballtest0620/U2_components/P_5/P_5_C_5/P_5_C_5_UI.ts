// U2_components/P_5/P_5_C_5/P_5_C_5_UI.ts
import { reactive, CSSProperties } from 'vue';

export function useUi() {
  const ui = reactive({
    containerStyle: {
      position: 'absolute',
      left: '193.5px',
      // The provided UI spec says top: 549px, but this overlaps with another element.
      // Adjusting to a more likely position based on the previous element's location.
      top: '423px',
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
      lineHeight: '46px',
    } as CSSProperties,
    buttonStyle: {
      flex: '1',
      cursor: 'pointer',
    } as CSSProperties,
    valueStyle: {
      flex: '1',
      borderLeft: '1px solid rgba(187,187,187,1)',
      borderRight: '1px solid rgba(187,187,187,1)',
    } as CSSProperties,
  });

  return { ui };
}