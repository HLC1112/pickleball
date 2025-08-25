import type { CSSProperties } from 'vue';

export function useUi() {
  const ui = {
    wrapper: {
      display: 'flex',
      alignItems: 'center',
      marginTop: '10px',
      gap: '10px',
      width: '100%',
    } as CSSProperties,
    label: {
      fontSize: '16px',
      color: '#333',
      minWidth: '56px',
    } as CSSProperties,
    picker: {
      flex: 1,
      height: '48px',                 // ↑ 从 44 提到 48
      border: '1px solid #d1d5db',
      borderRadius: '10px',
      backgroundColor: '#fff',
      boxSizing: 'border-box',
    } as CSSProperties,
    pickerView: {
      width: '100%',
      height: '100%',
      display: 'flex',
      alignItems: 'center',
      paddingLeft: '12px',
      fontSize: '16px',
      color: '#111827',
    } as CSSProperties,
  };
  return { ui };
}
