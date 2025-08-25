import { watch } from 'vue';
import type { Props, Emits } from './P_4_C_12_STATE';

export function useControl(props: Props, emit: Emits) {
  watch(() => props.hasBall, (newValue) => {
    emit('listen_possession', newValue);
  });
}