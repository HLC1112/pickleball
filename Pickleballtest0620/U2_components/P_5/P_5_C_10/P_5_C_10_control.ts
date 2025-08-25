// U2_components/P_5/P_5_C_10/P_5_C_10_control.ts
import { reactive } from 'vue';
import { initialState, IState } from './P_5_C_10_STATE';
import { useStore } from './P_5_C_10_U4_STORE';
import { useRouter } from './P_5_C_10_U5_router';

export function useControl(props: any, emit: any) {
  const state: IState = reactive(initialState);
  const { clearUserSession } = useStore();
  const { navigateTo } = useRouter();

  const handleClick = () => {
    if (state.isLoading) return;

    state.isLoading = true;
    emit('user_logout');

    try {
      clearUserSession();
      navigateTo('P_5_C_10');
    } catch (error) {
      console.error('Error during sign out:', error);
    } finally {
      state.isLoading = false;
    }
  };

  return {
    state,
    handleClick,
  };
}