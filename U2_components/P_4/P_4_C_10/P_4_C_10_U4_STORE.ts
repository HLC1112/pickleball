// FILE: src/U2_components/NP_4_C_10/NP_4_C_10_U4_store.ts (Updated)
import { computed } from 'vue';
// [已修改] 导入您提供的 store
import { useP_7_store_3Store } from '@/U4_stores/Y_7';

export function useScore1Store() {
  const gameStore = useP_7_store_3Store();
  return {
    // 从 score12 读取数据
    score: computed(() => gameStore.score12?? 0),
  };
}