import { ref, readonly } from 'vue';

const score2 = ref(0);

export function useStore() {
  return {
    score2: readonly(score2),
  };
}