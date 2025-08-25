//P_1_C_5_button_control.ts
import { useUserStatus } from './P_1_C_5_button_U4_STORE';
import { appNavigate } from '../../../U5_router/U5_router';

export function useButtonControl(emit: (event: 'show-login-popup') => void) {
  const { isLoggedIn } = useUserStatus();
  const handleClick = () => {
    if (isLoggedIn.value) {
      appNavigate('P_1_C_5'); 
    } else {
      emit('show-login-popup');
    }
  };
  return {
    handleClick,
  };
}