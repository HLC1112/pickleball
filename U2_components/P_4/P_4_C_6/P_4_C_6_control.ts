import { usePlayerNameStore } from './P_4_C_6_U4_STORE';

export function useControl() {
  const { playerName } = usePlayerNameStore();
  return { playerName };
}