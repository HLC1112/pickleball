//P_1_C_2_button_control.ts
import { useUserStatus } from './P_1_C_2_button_U4_STORE';

type ButtonProps = {
  url: string;
  icon?: any;
};

type Emits = {
  (e: 'show-login-popup'): void;
  (e: 'show-url-popup', payload: string): void;
};

export function useButtonControl(props: ButtonProps, emit: Emits) {
  const { isLoggedIn } = useUserStatus();

  const handleClick = () => {
    if (isLoggedIn.value) {
      emit('show-url-popup', props.url);
    } else {
      emit('show-login-popup');
    }
  };

  return {
    handleClick,
  };
}