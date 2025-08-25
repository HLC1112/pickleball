// FILE: src/U2_components/P_4/P_4_C_19/P_4_C_19_control.ts
// -------------------------------------------------------------------
import { usePossessionStore } from './P_4_C_19_U4_STORE';

export function useControl() {
  const { isVisible, ballCount } = usePossessionStore();
  
  return {
    isVisible,
    ballCount,
  };
}