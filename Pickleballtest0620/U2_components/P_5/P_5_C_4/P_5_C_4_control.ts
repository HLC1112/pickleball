// U2_components/P_5/P_5_C_4/P_5_C_4_control.ts
import { reactive, watch, onMounted } from 'vue';
import { IProps, initialState, IState } from './P_5_C_4_STATE';
import { useStore } from './P_5_C_4_U4_STORE';

export function useControl(props: IProps, emit: any) {
  const state: IState = reactive(initialState);
  const { updateChangeEnds } = useStore();

  const handleSelect = (selection: 'Yes' | 'No') => {
    if (state.currentSelection !== selection) {
      state.currentSelection = selection;
      updateChangeEnds(selection);
      emit('update:currentValue', selection);
    }
  };

  onMounted(() => {
    if (props.currentValue) {
      state.currentSelection = props.currentValue;
    }
  });

  watch(() => props.currentValue, (newValue) => {
    if (newValue) {
      state.currentSelection = newValue;
    }
  });

  return {
    state,
    handleSelect,
  };
}