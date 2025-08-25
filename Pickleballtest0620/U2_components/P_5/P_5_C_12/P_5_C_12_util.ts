// U2_components/P_5/P_5_C_12/P_5_C_12_UI.ts
import { reactive, CSSProperties } from 'vue';

export function useUi() {
  const ui = reactive({
    imageSrc: '/static/images/P_5_E_25.png',
    buttonStyle: {
      position: 'absolute',
      left: '323px',
      top: '805px',
      width: '24px',
      height: '24px',
      cursor: 'pointer',
    } as CSSProperties,
  });

  return { ui };
}