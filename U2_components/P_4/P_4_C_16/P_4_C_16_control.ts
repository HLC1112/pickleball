import { useTeamNameStore } from './P_4_C_16_U4_STORE';

export function useControl() {
  const { teamName } = useTeamNameStore();
  return { teamName };
}