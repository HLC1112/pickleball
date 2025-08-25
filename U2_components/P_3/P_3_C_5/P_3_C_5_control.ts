// FILE: src/U2_components/P_3/P_3_C_5/P_3_C_5_control.ts

import { useP3C5Store } from './P_3_C_5_U4_STORE';
import { eventBus } from '../../../U15_event_bus/event_bus';

export function useP3C5Control() {
  const { teamList, selectedTeamName, currentIndex } = useP3C5Store();

  const handleSelect = (e: any) => {
    const selectedIndex = e.detail.value as number;
    const newTeamName = teamList.value[selectedIndex];

    if (newTeamName && newTeamName !== selectedTeamName.value) {
      const colorCode = newTeamName.replace(/ Team$/, '').trim();

      console.log(`[P_3_C_5_control] Right team selected: ${newTeamName}. Emitting CMD:UPDATE_TEAM_COLOR with color: ${colorCode}`);

      eventBus.emit('CMD:UPDATE_TEAM_COLOR', {
          position: 2, // 2 代表右侧设备
          colorCode: colorCode,
      });
    }
  };

  return {
    teamList,
    selectedTeamName,
    currentIndex,
    handleSelect,
  };
}