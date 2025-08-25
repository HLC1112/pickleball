import { ref, readonly } from 'vue';

const bluePlayer1Name = ref('Player 1');

export function useStore() {
  return {
    playerName: readonly(bluePlayer1Name),
  };
}