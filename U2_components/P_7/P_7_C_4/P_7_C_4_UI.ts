// U2_components/P_7/P_7_C_4/P_7_C_4_UI.ts
import { reactive, CSSProperties } from 'vue';

export function useUi() {
  const ui = reactive({
    buttonStyle: {
        position: 'absolute',
        left: '51px',
        top: '648px',
        width: '300px',
        height: '40px',
        lineHeight: '40px',
        borderRadius: '50px',
        background: 'linear-gradient(180deg, rgba(67,214,215,1) 0%,rgba(17,116,117,1) 100%)',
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