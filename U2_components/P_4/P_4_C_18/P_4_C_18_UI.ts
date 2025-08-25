// FILE: src/U2_components/P_4/P_4_C_18/P_4_C_18_UI.ts
// -------------------------------------------------------------------
import type { CSSProperties } from 'vue';

export const wrapper: CSSProperties = {
  position: 'absolute',
  left: '30px',
  top: '540px',
  width: '64px',
  height: '30px',
  zIndex: 2,
};

export const ball1: CSSProperties = {
  position: 'absolute',
  left: '0px',
  top: '0px',
  width: '30px',
  height: '30px',
  backgroundImage: "url('/static/images/P_4_E_25.png')", // 使用P_4_C_18的图标
  backgroundSize: 'contain',
  backgroundPosition: 'center',
  backgroundRepeat: 'no-repeat',
};

export const ball2: CSSProperties = {
  position: 'absolute',
  left: '34px',
  top: '0px',
  width: '30px',
  height: '30px',
  backgroundImage: "url('/static/images/P_4_E_25.png')", // 使用相同的图标
  backgroundSize: 'contain',
  backgroundPosition: 'center',
  backgroundRepeat: 'no-repeat',
};