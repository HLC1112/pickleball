import { ref, computed } from 'vue';
import { useStore } from './P_4_C_5_U4_STORE';
import type { Props, Emits, VoiceOption } from './P_4_C_5_STATE';

export function useControl(props: Props, emit: Emits) {
  const isMenuOpen = ref(false);
  const { currentVoice, voiceOptions, setCurrentVoice } = useStore();

  const buttonText = computed(() => currentVoice.value.name);

  const toggleMenu = () => {
    isMenuOpen.value = !isMenuOpen.value;
    emit('onClick');
  };

  const handleOptionClick = (option: VoiceOption) => {
    setCurrentVoice(option);
    emit('toggle_voice', option);
    isMenuOpen.value = false;
  };

  return {
    isMenuOpen,
    buttonText,
    voiceOptions,
    toggleMenu,
    handleOptionClick,
  };
}