import type { CSSProperties } from 'vue';

export const wrapper: CSSProperties = {
  position: 'absolute',
  left: '130.5px',
  top: '232px',
  width: '110px',
  height: '38px',
  zIndex: 2,
};

export const icon: CSSProperties = {
  position: 'absolute',
  left: '0',
  top: '8px',
  width: '30px',
  height: '30px',
  backgroundSize: 'contain',
  backgroundPosition: 'center',
  backgroundRepeat: 'no-repeat',
  // 将图片路径直接定义在这里
  backgroundImage: "url('/static/images/P_4_E_9.png')",
};

export const text: CSSProperties = {
  position: 'absolute',
  left: '57px',
  top: '0',
  width: '27px',
  height: '17px',
  lineHeight: '17px',
  color: 'rgba(255, 255, 255, 1)',
  fontSize: '12px',
  textAlign: 'center',
  fontFamily: 'PingFangSC-regular',
};

export const progressBarBg: CSSProperties = {
  position: 'absolute',
  left: '30px',
  top: '22px',
  width: '80px',
  height: '11px',
  borderRadius: '10px',
  backgroundColor: '#555',
  overflow: 'hidden',
};

export const progressBar: CSSProperties = {
  height: '100%',
  borderRadius: '10px',
  backgroundColor: 'rgba(162, 239, 77, 1)',
  transition: 'width 0.3s ease-in-out',
};