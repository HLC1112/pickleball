// U2_components/P_2/P_2_C_8/P_2_C_8_UI.ts
import { reactive, computed, CSSProperties } from 'vue';
import { IProps } from './P_2_C_8_U9_DOMAIN';

// useUi hook 现在接收 props，以便根据状态动态计算样式
export function useUi(props: IProps) {
  const ui = reactive({
    containerStyle: {
      position: 'absolute',
      left: '80px',
      top: '666px',
      width: '100%',
      height: '22px',
      display: 'flex',
      alignItems: 'center',
      zIndex: 3,
      cursor: 'pointer'
    } as CSSProperties,
    
    labelStyle: {
      lineHeight: '19px',
      color: 'rgba(161,98,34,1)',
      fontSize: '13px',
      textAlign: 'left',
      fontFamily: 'SourceHanSansSC-light',
    } as CSSProperties,

    customCheckboxStyle: computed((): CSSProperties => ({
      display: 'inline-block',
      width: '13px',
      height: '13px',
      marginRight: '5px', 
      borderRadius: '50%',
      transition: 'background-color 0.2s ease',
	  border:'2px solid rgba(161,98,34,1)',
      backgroundColor: props.modelValue ? 'rgba(162,239,77,1)' : 'rgba(188, 188, 188, 1)', 
    })),
  });

  return { ui };
}