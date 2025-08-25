import { watch } from 'vue';
import type { Props, Emits } from './P_4_C_10_STATE';

export function useControl(props: Props, emit: Emits) {
  watch(() => props.score, (newScore) => {
    emit('listen_score', newScore);
  });
}