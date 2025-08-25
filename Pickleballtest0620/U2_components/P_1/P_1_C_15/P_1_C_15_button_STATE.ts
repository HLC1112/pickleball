import { ref } from 'vue';

export function useButtonState() {
  const isLoading = ref<boolean>(false);

  return {
    isLoading,
  };
}