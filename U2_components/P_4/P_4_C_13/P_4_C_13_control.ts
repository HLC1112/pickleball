import { usePlayerNameStore } from './P_4_C_13_U4_STORE';

export function useControl() {
  const { playerName } = usePlayerNameStore();
  return { playerName };
}