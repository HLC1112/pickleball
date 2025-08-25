// U2_components/P_6/P_6_C_2/P_6_C_2_UI.ts
import { reactive, CSSProperties } from 'vue';
import { IState } from './P_6_C_2_STATE';

export function useUi(state: IState) {
  const ui = reactive({
    macAddressStyle: {
      position: 'absolute',
      left: '42px',
      top: '401px',
      width: '160px',
      height: '23px',
      lineHeight: '23px',
      color: 'rgba(0,0,0,1)',
      fontSize: '16px',
      textAlign: 'left',
      fontFamily: 'PingFangSC-regular',
    } as CSSProperties,
    statusStyle: {
      connected: {
        position: 'absolute',
        left: '265px',
        top: '378px',
        width: '81px',
        height: '23px',
        lineHeight: '23px',
        color: 'rgba(129,179,55,1)',
        fontSize: '16px',
        textAlign: 'left',
        fontFamily: 'PingFangSC-regular',
      } as CSSProperties,
      disconnected: {
        position: 'absolute',
        left: '265px',
        top: '378px',
        width: '120px',
        height: '23px',
        lineHeight: '23px',
        color: 'rgba(154,154,154,1)',
        fontSize: '16px',
        textAlign: 'left',
        fontFamily: 'PingFangSC-regular',
      } as CSSProperties,
    },
    forgetButtonStyle: {
      position: 'absolute',
      left: '294px',
      top: '401px',
      width: '52px',
      height: '23px',
      lineHeight: '23px',
      color: 'rgba(149,29,29,1)',
      fontSize: '16px',
      textAlign: 'left',
      fontFamily: 'PingFangSC-regular',
      cursor: 'pointer',
      textDecoration: 'underline',
    } as CSSProperties,
  });

  return { ui };
}