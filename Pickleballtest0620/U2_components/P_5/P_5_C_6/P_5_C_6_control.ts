// U2_components/P_5/P_5_C_6/P_5_C_6_control.ts
import { reactive, watch, onMounted } from 'vue';
import { IProps, initialState, IState } from './P_5_C_6_STATE';
import { useStore } from './P_5_C_6_U4_STORE';

export function useControl(props: IProps, emit: any) {
  const state: IState = reactive(initialState);
  const { updateLockRoc } = useStore();

  const handleSelect = (value: boolean) => {
    if (state.isLocked !== value) {
      state.isLocked = value;
      updateLockRoc(value);
      emit('update:currentValue', value);
    }
  };

  onMounted(() => {
    if (props.currentValue !== undefined) {
      state.isLocked = props.currentValue;
    }
  });

  watch(() => props.currentValue, (newValue) => {
    if (newValue !== undefined) {
      state.isLocked = newValue;
    }
  });

  return {
    state,
    handleSelect,
  };
}