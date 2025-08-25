import { ref, readonly } from 'vue';

const redTeamName = ref('Red Team');

export function useStore() {
  return {
    teamName: readonly(redTeamName),
  };
}