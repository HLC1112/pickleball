// U2_components/P_6/P_6_C_3/P_6_C_3_UI.ts
import { reactive, CSSProperties } from 'vue';

export function useUi() {
  const ui = reactive({
    scrollContainerStyle: {
      position: 'absolute',
      left: '36.5px',
      top: '517px',
      width: '320px',
      height: '119px',
      overflowY: 'auto',
    } as CSSProperties,
    listItemContainerStyle: (index: number): CSSProperties => ({
      position: 'relative',
      width: '100%',
      height: '25px',
      marginBottom: '10px',
    }),
    deviceTextStyle: {
      position: 'absolute',
      left: '0px',
      top: '0px',
      width: '256px',
      height: '25px',
      lineHeight: '25px',
      color: 'rgba(154,154,154,1)',
      fontSize: '18px',
      textAlign: 'left',
      fontFamily: 'PingFangSC-regular',
    } as CSSProperties,
    connectIconSrc: '/static/images/P_6_E_15.png',
    connectIconStyle: {
      position: 'absolute',
      left: '295.5px', // Adjusted for relative positioning
      top: '0px',
      width: '24px',
      height: '24px',
      cursor: 'pointer',
    } as CSSProperties,
  });

  return { ui };
}