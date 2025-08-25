import { loginApi } from './P_1_C_12_button_U3_API';
import { useUserStoreActions } from './P_1_C_12_button_U4_STORE';
import { Ref } from 'vue';

type ButtonState = {
  account: string;
  password: string;
};

type Emits = {
  (e: 'login-success', payload: any): void;
  (e: 'login-error', payload: string): void;
};

export function useButtonControl(state: ButtonState, emit: Emits, isLoading: Ref<boolean>) {
  const { updateUser } = useUserStoreActions();

  const handleClick = async () => {
    isLoading.value = true;
    try {
      const user = await loginApi(state.account, state.password);
      updateUser(user);
      emit('login-success', user);
    } catch (error: any) {
      emit('login-error', error.message || 'Login failed');
    } finally {
      isLoading.value = false;
    }
  };

  return {
    handleClick,
  };
}