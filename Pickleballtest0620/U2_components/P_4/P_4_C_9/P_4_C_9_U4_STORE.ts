import { ref, readonly } from 'vue';

const blueTeamName = ref('Blue Team');

export function useStore() {
  return {
    teamName: readonly(blueTeamName),
  };
}