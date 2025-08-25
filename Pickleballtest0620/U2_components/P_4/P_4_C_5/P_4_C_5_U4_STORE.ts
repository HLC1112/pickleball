import { ref, readonly } from 'vue';
import type { VoiceOption } from './P_4_C_5_STATE';

const voiceOptions = ref<VoiceOption[]>([
  { id: 'en-male', name: 'English Male' },
  { id: 'en-female', name: 'English Female' },
  { id: 'cn-male', name: 'Chinese Male' },
  { id: 'cn-female', name: 'Chinese Female' },
]);

const currentVoice = ref<VoiceOption>(voiceOptions.value[0]);

export function useStore() {
  const setCurrentVoice = (voice: VoiceOption) => {
    currentVoice.value = voice;
  };

  return {
    currentVoice: readonly(currentVoice),
    voiceOptions: readonly(voiceOptions),
    setCurrentVoice,
  };
}