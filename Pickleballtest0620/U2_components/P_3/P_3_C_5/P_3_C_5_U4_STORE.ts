import { computed } from 'vue';
// 假设这是管理P_3页面蓝牙状态的中心store
import { useP3BluetoothStore } from '../../../U4_stores/Y_3';

export function useStore() {
  const p3BluetoothStore = useP3BluetoothStore();

  // 根据需求 P_3_C_5: 可选择队伍名称，并更新至P_3_E_8
  // 获取所有可用的队伍/设备列表
  const availableTeams = computed(() => p3BluetoothStore.availableTeams);

  // 提供一个方法来更新所选的队伍名称
  const selectTeam = (teamName: string) => {
    p3BluetoothStore.selectRightTeam(teamName);
  };

  return {
    availableTeams,
    selectTeam,
  };
}