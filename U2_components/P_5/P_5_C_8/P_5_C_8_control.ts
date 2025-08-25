// U2_components/P_5/P_5_C_8/P_5_C_8_control.ts
import { reactive, onMounted, watch } from 'vue';
import { IProps, initialState, IState } from './P_5_C_8_STATE';
import { useStore } from './P_5_C_8_U4_STORE';

export function useControl(props: IProps, emit: any) {
  const state: IState = reactive(initialState);
  const { getFunTimeId } = useStore();

  const fetchId = () => {
    emit('get_user_ID');
    state.gameId = getFunTimeId();
  };

  onMounted(() => {
    fetchId();
  });

  watch(() => props.userId, () => {
    fetchId();
  });

  return {
    state,
  };
}