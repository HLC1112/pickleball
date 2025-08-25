// ===================================================================
// FILE: src/U2_components/P_5/P_5_C_1/P_5_C_1_control.ts (已修改)
// 职责: [REFACTOR] 恢复从Store获取选项，但保持为“哑”组件，仅通过emit通信。
// ===================================================================
import { reactive, computed } from 'vue';
import { useP_7_store_3Store } from '@/U4_stores/Y_7';
import type { Props, Emits } from './P_5_C_1_STATE';
import type { VoiceOption } from '@/U4_stores/Y_7';

export function useControl(props: Props, emit: Emits) {
  const state = reactive({
    isMenuOpen: false,
  });

  // [REFACTOR] 直接从全局游戏状态Store获取语音选项
  const gameStore = useP_7_store_3Store();
  const voiceOptions = computed(() => gameStore.voiceOptions);
  
  // [REFACTOR] 根据传入的 modelValue (e.g., 'USM1') 找到对应的显示标签 (e.g., 'English Male')
  const currentVoiceDisplay = computed(() => {
    const selectedOption = voiceOptions.value.find(opt => opt.value === props.modelValue);
    return selectedOption ? selectedOption.label : 'Select Voice';
  });

  const toggleMenu = () => {
    state.isMenuOpen = !state.isMenuOpen;
  };

  const closeMenu = () => {
    state.isMenuOpen = false;
  };

  const handleSelect = (option: VoiceOption) => {
    // [REFACTOR] 逻辑简化：只负责emit出选项的 value
    if (option.value !== props.modelValue) {
        emit('update:modelValue', option.value);
    }
    closeMenu();
  };

  return {
    state,
    currentVoice: currentVoiceDisplay,
    voiceOptions,
    handleSelect,
    toggleMenu,
    closeMenu,
  };
}