import { computed } from 'vue';
import { useP_7_store_3Store } from '@/U4_stores/Y_7';

export function useTeamNameStore() {
    const gameStore = useP_7_store_3Store();
    return {
        teamName: computed(() => gameStore.team2Name),
    };
}