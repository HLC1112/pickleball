import type { CSSProperties } from 'vue';

export const wrapper: CSSProperties = {
  position: 'absolute',
  left: '96.5px',
  top: '124px',
  width: '200px',
  height: '35px',
  zIndex: 2,
};

export const button: CSSProperties = {
  width: '100%',
  height: '100%',
  lineHeight: '35px',
  borderRadius: '30px',
  backgroundColor: 'rgba(55,127,127,0.61)',
  color: 'rgba(206,206,206,1)',
  fontSize: '16px',
  textAlign: 'center',
  fontFamily: 'PingFangSC-regular',
  border: '1px solid rgba(190,190,190,1)',
  cursor: 'pointer',
};

export const dropdownMenu: CSSProperties = {
  position: 'absolute',
  top: '105%',
  left: '0',
  width: '100%',
  backgroundColor: '#333',
  borderRadius: '10px',
  border: '1px solid rgba(190,190,190,1)',
  zIndex: 6,
  overflow: 'hidden',
};

export const ul: CSSProperties = {
  listStyle: 'none',
  margin: '0',
  padding: '0',
};

export const li: CSSProperties = {
  padding: '10px',
  color: 'white',
  cursor: 'pointer',
  textAlign: 'center',
};