// U2_components/P_3/P_3_C_5/P_3_C_5_control.ts
import { ref } from 'vue';
import { useStore } from './P_3_C_5_U4_STORE';
import type { Props } from './P_3_C_5_STATE';

export function useControl(props: Props, emit: (event: 'onSelect', value: string) => void) {
  const { team2DeviceList } = useStore();
  
  const selectedTeam = ref('');

  const handleSelect = () => {
    emit('onSelect', selectedTeam.value);
  };

  return {
    selectedTeam,
    team2DeviceList,
    handleSelect,
  };
}