// U2_components/P_3/P_3_C_3/P_3_C_3_control.ts
import { ref } from 'vue';
import { useStore } from './P_3_C_3_U4_STORE';
import type { Props } from './P_3_C_3_STATE';

export function useControl(props: Props, emit: (event: 'onSelect', value: string) => void) {
  const { team1DeviceList } = useStore();
  
  const selectedTeam = ref('');

  const handleSelect = () => {
    emit('onSelect', selectedTeam.value);
  };

  return {
    selectedTeam,
    team1DeviceList,
    handleSelect,
  };
}