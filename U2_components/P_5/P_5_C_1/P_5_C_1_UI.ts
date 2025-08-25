// U2_components/P_5/P_5_C_1/P_5_C_1_UI.ts
import { reactive, CSSProperties } from 'vue';

export function useUi() {
  const ui = reactive({
    containerStyle: {
        position: 'absolute',
        left: '193.5px',
        top: '166px',
        width: '153px',
        fontFamily: 'PingFangSC-regular',
    } as CSSProperties,
    selectorStyle: {
        height: '46px',
        lineHeight: '46px',
        borderRadius: '10px',
        backgroundColor: 'rgba(239,239,239,1)',
        color: 'rgba(16,16,16,1)',
        fontSize: '18px',
        textAlign: 'center',
        border: '1px solid rgba(187,187,187,1)',
        cursor: 'pointer',
        userSelect: 'none',
    } as CSSProperties,
    dropdownStyle: {
        position: 'absolute',
        top: '48px',
        left: '0',
        width: '100%',
        backgroundColor: 'rgba(239,239,239,1)',
        border: '1px solid rgba(187,187,187,1)',
        borderRadius: '10px',
        listStyle: 'none',
        padding: '0',
        margin: '0',
        zIndex: '1000',
        maxHeight: '200px',
        overflowY: 'auto',
    } as CSSProperties,
    optionStyle: {
        padding: '10px',
        textAlign: 'center',
        cursor: 'pointer',
        fontSize: '16px'
    } as CSSProperties
  });

  return { ui };
}