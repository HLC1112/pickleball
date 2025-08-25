import type { CSSProperties } from 'vue';

export const wrapper: CSSProperties = {
  position: 'absolute',
  left: '299.5px',
  top: '281px',
  width: '64px',
  height: '30px',
  zIndex: 2,
};

// 在基础样式中加入通用的背景属性
const baseImageStyles: CSSProperties = {
  position: 'absolute',
  top: '0px',
  width: '30px',
  height: '30px',
  backgroundColor: 'transparent',
  backgroundSize: 'contain',
  backgroundPosition: 'center',
  backgroundRepeat: 'no-repeat',
};

// 为 image1 添加自己的背景图
export const image1: CSSProperties = {
  ...baseImageStyles,
  left: '0px',
  backgroundImage: "url('/static/images/P_4_E_17.png')",
};

// 为 image2 添加自己的背景图
export const image2: CSSProperties = {
  ...baseImageStyles,
  left: '34px',
  backgroundImage: "url('/static/images/P_4_E_16.png')",
};