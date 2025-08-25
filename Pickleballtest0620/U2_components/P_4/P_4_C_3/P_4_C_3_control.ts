import { ref } from 'vue';
import { useApi } from './P_4_C_3_U3_API';
import { useStore } from './P_4_C_3_U4_STORE';
import type { Props, Emits } from './P_4_C_3_STATE';

export function useControl(props: Props, emit: Emits) {
  const isLoading = ref(false);
  const { initializeMatch } = useApi();
  const { userId, updateMatchState } = useStore();

  const handleClick = async () => {
    if (isLoading.value) return;

    emit('onClick');
    isLoading.value = true;

    try {
      const matchData = await initializeMatch(userId.value);
      updateMatchState(matchData);
      emit('reset_game');
    } catch (error) {
      console.error('Failed to reset game state:', error);
    } finally {
      isLoading.value = false;
    }
  };

  return {
    isLoading,
    handleClick,
  };
}