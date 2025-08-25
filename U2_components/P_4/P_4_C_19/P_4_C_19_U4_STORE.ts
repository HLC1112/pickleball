// ===================================================================
// Component: P_4_C_19 (红队右侧)
// FILE: src/U2_components/P_4/P_4_C_19/P_4_C_19_U4_STORE.ts
// ===================================================================
import { computed } from 'vue';
import { useP_7_store_3Store } from '@/U4_stores/Y_7';

export function usePossessionStore() {
    const gameStore = useP_7_store_3Store();

    // 假设红队右侧球员的位置是 pos3
    const myPosition = 3;

    const isVisible = computed(() => {
        return gameStore.serverPositionIndex === myPosition;
    });

    const ballCount = computed(() => {
        return isVisible.value ? gameStore.serveCount : 0;
    });

    return { isVisible, ballCount };
}