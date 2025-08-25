// ===================================================================
// Component: P_4_C_18 (红队左侧)
// FILE: src/U2_components/P_4/P_4_C_18/P_4_C_18_U4_STORE.ts
// ===================================================================
import { computed } from 'vue';
import { useP_7_store_3Store } from '@/U4_stores/Y_7';

export function usePossessionStore() {
    const gameStore = useP_7_store_3Store();

    // 假设红队左侧球员的位置是 pos4
    const myPosition = 4;

    const isVisible = computed(() => {
        return gameStore.serverPositionIndex === myPosition;
    });

    const ballCount = computed(() => {
        return isVisible.value ? gameStore.serveCount : 0;
    });

    return { isVisible, ballCount };
}