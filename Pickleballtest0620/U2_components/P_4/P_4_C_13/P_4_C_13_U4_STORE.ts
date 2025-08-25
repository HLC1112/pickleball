import { ref, readonly } from 'vue';

const redPlayer1Name = ref('Player 1');

export function useStore() {
  return {
    playerName: readonly(redPlayer1Name),
  };
}