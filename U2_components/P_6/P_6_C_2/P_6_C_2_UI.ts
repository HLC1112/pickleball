// U2_components/P_6/P_6_C_2/P_6_C_2_UI.ts
import { reactive, CSSProperties } from 'vue';

export function useUi() {
  const ui = reactive({
    wrapperStyle: {
      width: '100%',
      display: 'flex',
      flexDirection: 'column',
      gap: '12px',
    } as CSSProperties,

    headerStyle: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
    } as CSSProperties,

    rocTitleStyle: {
      backgroundColor: 'rgba(222,134,143,1)',
      color: '#111827',
      fontSize: '16px',
      fontWeight: 700,
      padding: '6px 10px',
      borderRadius: '8px',
      textAlign: 'center',
      letterSpacing: '0.2px',
    } as CSSProperties,

    infoRowStyle: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
    } as CSSProperties,

    macAddressGroupStyle: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'flex-start',
      gap: '2px',
    } as CSSProperties,

    macAddressLabelStyle: {
      color: '#6b7280',
      fontSize: '15px',
    } as CSSProperties,

    macAddressValueStyle: {
      color: '#1f2937',
      fontSize: '15px',
      fontWeight: 600,
      fontFamily: 'monospace',
      letterSpacing: '0.3px',
    } as CSSProperties,

    statusStyle: {
      connected: {
        color: '#16a34a',
        fontSize: '15px',
        fontWeight: 700,
      } as CSSProperties,
      disconnected: {
        color: '#6b7280',
        fontSize: '15px',
        fontWeight: 600,
      } as CSSProperties,
    },

    forgetButtonStyle: {
      color: '#ef4444',
      fontSize: '15px',
      fontWeight: 600,
      cursor: 'pointer',
      textDecoration: 'underline',
      background: 'none',
      border: 'none',
      padding: 0,
    } as CSSProperties,
  });

  return { ui };
}
