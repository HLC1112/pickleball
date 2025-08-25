// ===================================================================
// FILE: src/U2_components/P_4/P_4_C_5/P_4_C_5_U4_STORE.ts (已修改)
// 职责: 作为与全局游戏Store (Y_7) 的数据通信接口。
// ===================================================================
import { computed } from 'vue';
import { VoiceOption, useP_7_store_3Store } from '@/U4_stores/Y_7';

export function useVoiceStore() {
    const gameStore = useP_7_store_3Store();

    // Getter: 响应式地获取可选语音列表（对象数组）
    const voiceOptions = computed(() => gameStore.voiceOptions as VoiceOption[]);

    // Getter: 响应式地获取当前选中语音的显示标签 (e.g., 'English Male')
    const currentVoiceLabel = computed(() => {
        const selected = voiceOptions.value.find(opt => opt.value === gameStore.currentVoice);
        return selected ? selected.label : gameStore.currentVoice || 'Select Voice';
    });

    return {
        currentVoiceLabel, // 返回 label 用于按钮显示
        voiceOptions,      // 返回完整的对象数组用于列表渲染
    };
}