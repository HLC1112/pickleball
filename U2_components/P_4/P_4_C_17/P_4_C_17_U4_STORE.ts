// FILE: src/U2_components/NP_4_C_17/NP_4_C_17_U4_store.ts (Updated)
import { computed } from 'vue';
// [已修改] 导入您提供的 store
import { useP_7_store_3Store } from '@/U4_stores/Y_7';

export function useScore2Store() {
    const gameStore = useP_7_store_3Store();
    return {
        // 从 score34 读取数据
        score: computed(() => gameStore.score34?? 0),
    };
}
