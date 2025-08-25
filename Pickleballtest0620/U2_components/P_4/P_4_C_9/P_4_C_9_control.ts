import { computed } from 'vue';
import type { Props } from './P_4_C_9_STATE';

export function useControl(props: Props) {
  const displayName = computed(() => props.teamName);

  return {
    displayName,
  };
}