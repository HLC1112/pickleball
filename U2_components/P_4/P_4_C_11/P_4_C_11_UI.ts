// ===================================================================
// FILE: src/U2_components/P_4/P_4_C_11/P_4_C_11_UI.ts
// ===================================================================
import type { CSSProperties } from 'vue';

export const wrapper: CSSProperties = {
  position: 'absolute',
  left: '29.5px',
  top: '281px',
  width: '64px',
  height: '30px',
  zIndex: 2,
};

// 第1颗球的样式
export const ball1: CSSProperties = {
  position: 'absolute',
  left: '0px',
  top: '0px',
  width: '30px',
  height: '30px',
  backgroundImage: "url('/static/images/P_4_E_14.png')", // 使用您指定的图标
  backgroundSize: 'contain',
  backgroundPosition: 'center',
  backgroundRepeat: 'no-repeat',
};

// 第2颗球的样式 (位置有偏移)
export const ball2: CSSProperties = {
  position: 'absolute',
  left: '34px', // 相对于第一颗球的偏移
  top: '0px',
  width: '30px',
  height: '30px',
  backgroundImage: "url('/static/images/P_4_E_14.png')", // 使用相同的图标
  backgroundSize: 'contain',
  backgroundPosition: 'center',
  backgroundRepeat: 'no-repeat',
};