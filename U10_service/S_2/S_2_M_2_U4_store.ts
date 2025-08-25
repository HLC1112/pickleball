/*
================================================================================
| 1.2 (新建)
| FILE: src/U10_services/S_2/S_2_M_2_U4_store.ts
| 职责: 音频服务与 gameStateStore (Y_7) 之间的适配器/桥梁。
================================================================================
*/
import { VoiceOption, useP_7_store_3Store } from '@/U4_stores/Y_7';

class AudioStoreAdapter {
    private get gameStore() {
        return useP_7_store_3Store();
    }

    /**
     * 从 Store 中读取当前的语音包设置。
     * @returns 当前语音包名称 (e.g., "USM1")
     */
    public getCurrentVoice(): string {
        return this.gameStore.currentVoice || 'USM1'; // 提供一个默认值
    }

    /**
     * 更新 Store 中的可选语音列表。
     * @param voiceOptions - 从 index.json 解析出的新语音选项数组。
     */
    public updateVoiceOptions(voiceOptions: VoiceOption[]) {
        // 【关键修改】直接将包含 value 和 label 的完整对象数组存入 store
        this.gameStore.updateGameState({ voiceOptions: voiceOptions });
        console.log('[S2_StoreAdapter] voiceOptions in gameStateStore updated:', voiceOptions);
    }
}

export const audioStoreAdapter = new AudioStoreAdapter();