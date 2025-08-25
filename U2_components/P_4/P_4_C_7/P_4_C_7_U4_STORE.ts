import { computed } from 'vue';
import { useP_7_store_3Store } from '@/U4_stores/Y_7';

export function usePlayerNameStore() {
    const gameStore = useP_7_store_3Store();
    return {
        playerName: computed(() => {
            const positionIndexAtUiPos1 = gameStore.pos1;
            const playerId = gameStore.playerIdByPositionIndex[positionIndexAtUiPos1];
            const player = gameStore.playersById[playerId];
            return player ? player.playerFullName : 'Player 1A';
        }),
    };
}