// U2_components/P_5/P_5_C_3/P_5_C_3_control.ts
import { reactive, onMounted, watch } from 'vue';
import { IProps, initialState } from './P_5_C_3_STATE';
import { useApi } from './P_5_C_3_U3_API';
import { useStore } from './P_5_C_3_U4_STORE';

export function useControl(props: IProps, emit: any) {
  const state = reactive(initialState);
  const { getLeadScoreList } = useApi();
  const { updateWinBy } = useStore();

  const updateValue = (newIndex: number) => {
    if (newIndex >= 0 && newIndex < state.options.length) {
      state.currentIndex = newIndex;
      const newValue = state.options[state.currentIndex];
      state.currentValue = newValue;
      updateWinBy(newValue);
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
    emit('get_lead_score_list');
    const scores = await getLeadScoreList();
    state.options = scores;
    
    let initialIndex = 0;
    if (props.currentValue && scores.includes(props.currentValue)) {
      initialIndex = scores.indexOf(props.currentValue);
    }
    
    updateValue(initialIndex);
  });

  watch(() => props.currentValue, (newValue) => {
    if (newValue !== undefined && state.options.includes(newValue)) {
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