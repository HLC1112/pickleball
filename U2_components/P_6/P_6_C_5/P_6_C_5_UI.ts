// U2_components/P_6/P_6_C_5/P_6_C_5_UI.ts
import { reactive, CSSProperties } from 'vue';

export function useUi() {
  const ui = reactive({
    buttonStyle: {
      margin: '8px auto 0 auto',
      width: '68px',
      height: '68px',
      backgroundColor: '#1f2937',
      color: '#ffffff',
      fontWeight: 700,
      borderRadius: '9999px',
      border: 'none',
      cursor: 'pointer',
      transition: 'all 0.15s ease-in-out',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '18px',
      boxShadow: '0 6px 14px rgba(0,0,0,0.10)',
      /* 底部安全区留白，避免被全面屏小横条遮挡 */
      paddingBottom: 'calc(env(safe-area-inset-bottom, 0px))',
    } as CSSProperties,
  });
  return { ui };
}
