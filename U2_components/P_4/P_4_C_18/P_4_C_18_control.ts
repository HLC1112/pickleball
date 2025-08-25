// FILE: src/U2_components/P_4/P_4_C_18/P_4_C_18_control.ts
// -------------------------------------------------------------------
import { usePossessionStore } from './P_4_C_18_U4_STORE';

export function useControl() {
  const { isVisible, ballCount } = usePossessionStore();
  
  return {
    isVisible,
    ballCount,
  };
}