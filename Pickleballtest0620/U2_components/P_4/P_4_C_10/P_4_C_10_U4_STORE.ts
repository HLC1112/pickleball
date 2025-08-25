import { ref, readonly } from 'vue';

const score1 = ref(0);

export function useStore() {
  return {
    score1: readonly(score1),
  };
}