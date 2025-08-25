import type { CSSProperties } from 'vue';

export const wrapper: CSSProperties = {
  position: 'absolute',
  left: '125.5px',
  top: '40px',
  width: '80px',
  height: '80px',
  zIndex: 2,
};

export const button: CSSProperties = {
  width: '100%',
  height: '100%',
  padding: '0px',
  border: 'none',
  backgroundColor: 'transparent', 
  backgroundImage: "url('/static/images/P_4_E_3.png')", 
  backgroundSize: '100% 100%',
  backgroundPosition: 'center',
  backgroundRepeat: 'no-repeat',
  cursor: 'pointer',
};