import { usePlayerNameStore } from './P_4_C_14_U4_STORE';

export function useControl() {
  const { playerName } = usePlayerNameStore();
  return { playerName };
}