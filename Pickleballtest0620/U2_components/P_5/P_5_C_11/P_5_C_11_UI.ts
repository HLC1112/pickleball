// U2_components/P_5/P_5_C_11/P_5_C_11_UI.ts
import { reactive, CSSProperties } from 'vue';

export function useUi() {
  const ui = reactive({

    
    buttonStyle: {
      position: 'absolute',
      left: '47px',
      top: '805px',
      width: '24px',
      height: '24px',
      cursor: 'pointer',
      border: 'none', 
      padding: 0,    
      backgroundColor: 'transparent', 
      backgroundImage: "url('/static/images/P_5_E_24.png')", 
      backgroundSize: 'contain',
      backgroundRepeat: 'no-repeat',
      backgroundPosition: 'center',

    } as CSSProperties,
  });

  return { ui };
}