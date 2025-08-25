// FILE: src/U2_components/P_3/P_3_C_3/P_3_C_3_control.ts
// 职责: P_3_C_3 组件的逻辑控制器。

import { useP3C3Store } from './P_3_C_3_U4_STORE';
// 【修改】导入 eventBus 用于触发API调用
import { eventBus } from '../../../U15_event_bus/event_bus';

export function useP3C3Control() {
  const { teamList, selectedTeamName, currentIndex } = useP3C3Store();

  const handleSelect = (e: any) => {
    const selectedIndex = e.detail.value as number;
    const newTeamName = teamList.value[selectedIndex];

    if (newTeamName && newTeamName !== selectedTeamName.value) {
      // 【修改】当用户选择新队伍时，不再仅仅更新本地状态，而是发出一个命令来调用API。
      // RocBridge 服务会监听此命令，调用API，并在成功后更新全局Store。
      // 这样可以确保UI状态与服务器状态一致。

      // 1. 从完整的队伍名称（如 "Blue Team"）中提取纯色名（如 "Blue"）。
      const colorCode = newTeamName.replace(/ Team$/, '').trim();

      console.log(`[P_3_C_3_control] Left team selected: ${newTeamName}. Emitting CMD:UPDATE_TEAM_COLOR with color: ${colorCode}`);

      // 2. 发出命令，通知 RocBridge 调用 /ROC/UpdateColor 接口。
      eventBus.emit('CMD:UPDATE_TEAM_COLOR', {
          position: 1, // 1 代表左侧设备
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