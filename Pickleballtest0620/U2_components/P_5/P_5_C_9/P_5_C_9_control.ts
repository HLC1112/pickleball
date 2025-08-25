// U2_components/P_5/P_5_C_9/P_5_C_9_control.ts
import { reactive } from 'vue';
import { initialState, IState } from './P_5_C_9_STATE';
import { useApi } from './P_5_C_9_U3_API';
import { useStore } from './P_5_C_9_U4_STORE';
import { appNavigate } from '../../../U5_router/U5_router';

export function useControl(props: any, emit: any) {
  const state: IState = reactive(initialState);
  const { getAllSettings } = useStore();
  const { saveSettings } = useApi();
  const handleClick = async () => {
    if (state.isSaving) return;

    state.isSaving = true;
    emit('save_user_settings');

    try {
      const settings = getAllSettings();
      const response = await saveSettings(settings);
      
      if (response.status === 'success') {
        appNavigate('P_5_C_9'); 
      } else {
        console.error('Failed to save settings:', response.reason);
      }
    } catch (error) {
      console.error('Error saving settings:', error);
    } finally {
      state.isSaving = false;
    }
  };

  return {
    state,
    handleClick,
  };
}