import { getGoogleAuthUrlApi } from './P_1_C_15_button_U3_API';
import { Ref } from 'vue';

type Emits = (e: 'login-error', payload: string) => void;

export function useButtonControl(isLoading: Ref<boolean>, emit: Emits) {
  const handleClick = async () => {
    isLoading.value = true;
    try {
      const authUrl = await getGoogleAuthUrlApi();
      window.location.href = authUrl;
    } catch (error: any) {
      emit('login-error', error.message || 'Failed to get Google login URL.');
      isLoading.value = false;
    }
  };

  return {
    handleClick,
  };
}