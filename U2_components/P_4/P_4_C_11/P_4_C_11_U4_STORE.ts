// ===================================================================
// Component: P_4_C_11 (蓝队左侧)
// FILE: src/U2_components/P_4/P_4_C_11/P_4_C_11_U4_STORE.ts
// ===================================================================
import { computed } from 'vue';
import { useP_7_store_3Store } from '@/U4_stores/Y_7';

export function usePossessionStore() {
    const gameStore = useP_7_store_3Store();

    // 假设蓝队左侧球员的位置是 pos2
    const myPosition = 2;

    const isVisible = computed(() => {
        // 如果服务器指定发球位置是我的位置，则显示
        return gameStore.serverPositionIndex === myPosition;
    });

    const ballCount = computed(() => {
        // 如果我可见，则显示服务器指定的发球数
        return isVisible.value ? gameStore.serveCount : 0;
    });

    return { isVisible, ballCount };
}