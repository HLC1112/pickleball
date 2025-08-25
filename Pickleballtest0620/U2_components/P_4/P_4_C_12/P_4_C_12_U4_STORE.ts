import { ref, readonly } from 'vue';

const hasBall = ref(false);

export function useStore() {
  return {
    hasBall: readonly(hasBall),
  };
}