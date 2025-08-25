// U2_components/P_8/P_8_C_1/P_8_C_1_control.ts
import { reactive } from 'vue';
import { initialState, IState } from './P_8_C_1_STATE';
import { useApi } from './P_8_C_1_U3_API';
import { useStore } from './P_8_C_1_U4_STORE';
import { useRouter } from './P_8_C_1_U5_router';

export function useControl(props: any, emit: any) {
  const state: IState = reactive(initialState);
  const { getUserId, clearUserData } = useStore();
  const { deleteAccount } = useApi();
  const { navigateToHome } = useRouter();

  const handleClick = async () => {
    if (state.isDeleting) return;

    state.isDeleting = true;
    emit('delete_user_account');

    try {
      const userId = getUserId();
      const response = await deleteAccount(userId);
      if (response.status === 'success') {
        clearUserData();
        navigateToHome();
      } else {
        console.error('Failed to delete account:', response.reason);
      }
    } catch (error) {
      console.error('Error deleting account:', error);
    } finally {
      state.isDeleting = false;
    }
  };

  return {
    state,
    handleClick,
  };
}