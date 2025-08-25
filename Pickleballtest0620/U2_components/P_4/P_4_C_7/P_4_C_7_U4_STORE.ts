import { ref, readonly } from 'vue';

const bluePlayer2Name = ref('Player 2');

export function useStore() {
  return {
    playerName: readonly(bluePlayer2Name),
  };
}