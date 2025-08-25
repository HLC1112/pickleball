import { computed } from 'vue';
import type { Props } from './P_4_C_14_STATE';

export function useControl(props: Props) {
  const displayName = computed(() => props.playerName);

  return {
    displayName,
  };
}