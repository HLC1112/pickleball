import { computed, CSSProperties } from 'vue';
import type { IProps } from './P_2_C_9_U9_DOMAIN'; 

export function useUi(props: IProps) {
  const isDisabled = computed(() => props.disabled || props.loading);

  const buttonStyle = computed((): CSSProperties => ({
    left: '46.5px',
    top: '702px',
    width: '300px',
    height: '40px',
    borderRadius: '50px',
    background: 'linear-gradient(180deg, rgba(67,214,215,1) 0%,rgba(17,116,117,1) 100%)',
    zIndex: 3,
    position: 'absolute',
    border: 'none',
    color: 'white',
    fontSize: '16px',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    cursor: isDisabled.value ? 'not-allowed' : 'pointer',
    opacity: isDisabled.value ? 0.6 : 1,
    transition: 'opacity 0.2s ease-in-out',
  }));
  
  return {
    buttonStyle,
    isDisabled, 
  };
}