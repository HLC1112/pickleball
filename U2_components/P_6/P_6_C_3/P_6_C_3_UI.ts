// U2_components/P_6/P_6_C_3/P_6_C_3_UI.ts
import { reactive, CSSProperties } from 'vue';

export function useUi() {
  const ui = reactive({
    scrollContainerStyle: {
      width: '100%',
      /* 列表上限给到视口高度的 28%，下限 80px，既不拥挤又能显示多行 */
      minHeight: '80px',
      maxHeight: '28vh',
      overflowY: 'auto',
      backgroundColor: '#FFFFFF',
      borderRadius: '8px',
      border: '1px solid #e5e7eb',
      padding: '6px',
      boxSizing: 'border-box',
    } as CSSProperties,

    listItemContainerStyle: (): CSSProperties => ({
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '10px 12px',
      borderBottom: '1px solid #f3f4f6',
    }),

    deviceTextStyle: {
      color: '#374151',
      fontSize: '14px',
      lineHeight: '18px',
    } as CSSProperties,

    connectIconStyle: {
      width: '22px',
      height: '22px',
      cursor: 'pointer',
      backgroundImage: 'url(/static/images/P_6_E_15.png)',
      backgroundSize: 'contain',
      backgroundRepeat: 'no-repeat',
    } as CSSProperties,

    emptyTextStyle: {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      height: '80px',
      color: '#6b7280',
      fontSize: '14px',
    } as CSSProperties,
  });

  return { ui };
}
