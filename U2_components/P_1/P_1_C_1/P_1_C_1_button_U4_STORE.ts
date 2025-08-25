import { computed } from 'vue';
import { useUserStore } from '../../../U4_stores/Y_1';

export function useUserStatus() {
  const userStore = useUserStore();
  const isLoggedIn = computed(() => userStore.isLoggedIn);

  return {
    isLoggedIn,
  };
}