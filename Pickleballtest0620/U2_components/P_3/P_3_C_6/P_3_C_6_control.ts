// U2_components/P_3/P_3_C_6/P_3_C_6_control.ts
import type { Props } from './P_3_C_6_STATE';
import { useStore } from './P_3_C_6_U4_STORE';

export function useControl(props: Props) {
  const { isSearching } = useStore();

  return {
    isSearching,
  };
}