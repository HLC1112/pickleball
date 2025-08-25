// U2_components/P_5/P_5_C_5/P_5_C_5_control.ts
import { reactive, onMounted, watch } from 'vue';
import { IProps, initialState } from './P_5_C_5_STATE';
import { useApi } from './P_5_C_5_U3_API';
import { useStore } from './P_5_C_5_U4_STORE';
import { useDomain } from './P_5_C_5_U9_DOMAIN';

export function useControl(props: IProps, emit: any) {
  const state = reactive(initialState);
  const { getConfigList } = useApi();
  const { updateMaskInput } = useStore();
  const { parseSeconds } = useDomain();

  const updateValue = (newIndex: number) => {
    if (newIndex >= 0 && newIndex < state.options.length) {
      state.currentIndex = newIndex;
      const newValue = state.options[state.currentIndex];
      state.currentValue = newValue;
      
      const numericValue = parseSeconds(newValue);
      updateMaskInput(numericValue);

      emit('update:currentValue', newValue);
    }
  };

  const increase = () => {
    const nextIndex = (state.currentIndex + 1) % state.options.length;
    updateValue(nextIndex);
  };

  const decrease = () => {
    const prevIndex = (state.currentIndex - 1 + state.options.length) % state.options.length;
    updateValue(prevIndex);
  };
  
  onMounted(async () => {
    emit('get_config_list');
    const configs = await getConfigList();
    state.options = configs;
    
    let initialIndex = 0;
    if (props.currentValue && configs.includes(props.currentValue)) {
      initialIndex = configs.indexOf(props.currentValue);
    }
    
    updateValue(initialIndex);
  });

  watch(() => props.currentValue, (newValue) => {
    if (newValue && state.options.includes(newValue)) {
      const newIndex = state.options.indexOf(newValue);
      if (newIndex !== state.currentIndex) {
        updateValue(newIndex);
      }
    }
  });

  return {
    state,
    increase,
    decrease,
  };
}