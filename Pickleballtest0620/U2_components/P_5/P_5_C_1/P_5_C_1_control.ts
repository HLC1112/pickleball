// U2_components/P_5/P_5_C_1/P_5_C_1_control.ts
import { reactive, onMounted } from 'vue';
import { IProps, initialState } from './P_5_C_1_STATE';
import { useApi } from './P_5_C_1_U3_API';
import { useStore } from './P_5_C_1_U4_STORE';

export function useControl(props: IProps, emit: any) {
  const state = reactive(initialState);
  const { getVoiceList } = useApi();
  const { updateCurrentVoice } = useStore();

  const toggleMenu = () => {
    state.isMenuOpen = !state.isMenuOpen;
  };
  
  const closeMenu = () => {
    state.isMenuOpen = false;
  }

  const handleSelect = (option: string) => {
    state.currentValue = option;
    updateCurrentVoice(option);
    emit('update:currentValue', option);
    closeMenu();
  };

  onMounted(async () => {
    emit('get_voice_list');
    const voices = await getVoiceList();
    state.options = voices;
    if (props.currentValue) {
        state.currentValue = props.currentValue;
    } else if (voices.length > 0) {
        state.currentValue = voices[0];
        updateCurrentVoice(voices[0]);
    }
  });

  return {
    state,
    handleSelect,
    toggleMenu,
    closeMenu,
  };
}