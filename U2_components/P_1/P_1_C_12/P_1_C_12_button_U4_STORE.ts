// /U2_components/P_1/P_1_C_1/P_1_C_1_button_U4_STORE.ts
import { computed } from 'vue';
// 从全局 Store 目录导入 useUserStore 这个 hook
import { useUserStore } from '../../../U4_stores/Y_1';

// 定义一个本地的 hook，供 control 层使用
export function useUserStatus() {
  const userStore = useUserStore();
  // 只暴露 isLoggedIn 这个 getter，因为这是 P_1_C_1 唯一关心的状态
  const isLoggedIn = computed(() => userStore.isLoggedIn);

  return {
    isLoggedIn,
  };
}