// U2_components/P_1/P_1_C_12/P_1_C_12_button_control.ts

import { useLoginService } from './P_1_C_12_button_U9_DOMAIN';
import type { LoginCredentialsDTO } from '../../../U13_dto/P_1_DTO';
import { reportError } from '../../../U7_utils/errorReporter';

type ButtonProps = {
  email: string;
  password: string;
  rememberMe: boolean;
};

type Emits = (event: 'login-success' | 'login-error', payload?: any) => void;
type Send = (event: any) => void;

export function useButtonControl(props: ButtonProps, emit: Emits, send: Send) {
  const { login } = useLoginService();

  const handleClick = async () => {
    if (!props.email || !props.password) {

      return;
    }

    send({ type: 'LOGIN', data: props });

    try {
      const credentials: LoginCredentialsDTO = {
        email: props.email,
        password: props.password,
        rememberMe: props.rememberMe,
      };
      
      const response = await login(credentials);

      if ('error' in response) {
        throw new Error(response.error);
      }
      
      console.log('[Control] Login successful, emitting to parent and sending SUCCESS to FSM.');
      emit('login-success', response);
      send({ type: 'SUCCESS', data: response });

    } catch (error: any) {
      console.error('[Control] Login failed:', error.message);
	  
	    await reportError({
        module: 'P_1_C_12_Login',
        errorMessage: error.message,
        stackTrace: error.stack,
      });

      send({ type: 'FAIL', error: error.message });
    }
  };

  return {
    handleClick,
  };
}