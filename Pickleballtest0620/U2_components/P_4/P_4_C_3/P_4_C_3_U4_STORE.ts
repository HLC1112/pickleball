import { ref } from 'vue';

// This is a mock store. In a real app, you would use Pinia or another state management library.
const globalGameState = ref({});
const currentUserId = ref('user-123'); // Mock user ID

export function useStore() {
  const updateMatchState = (matchData: object) => {
    console.log('Updating gameStateStore with:', matchData);
    globalGameState.value = { ...globalGameState.value, ...matchData };
  };

  return {
    userId: currentUserId,
    updateMatchState,
  };
}