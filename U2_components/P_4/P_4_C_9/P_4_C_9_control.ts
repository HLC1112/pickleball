import { useTeamNameStore } from './P_4_C_9_U4_STORE';

export function useControl() {
  const { teamName } = useTeamNameStore();
  return { teamName };
}