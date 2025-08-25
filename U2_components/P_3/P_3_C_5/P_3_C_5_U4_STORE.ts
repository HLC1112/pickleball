// FILE: src/U2_components/P_3/P_3_C_5/P_3_C_5_U4_STORE.ts
// 职责: 作为 P_3_C_5 组件的 Store Facade。
// 从全局 Store 中派生出该组件所需的特定响应式状态。

import { computed } from 'vue';
import { useBluetoothStore } from '../../../U4_stores/Y_3';
import { storeToRefs } from 'pinia';

export function useP3C5Store() {
  const btStore = useBluetoothStore();
  const { availableTeams, rightDevice } = storeToRefs(btStore);

  // 【修改】为 picker 的 :range 提供一个纯字符串数组
  const teamList = computed(() => availableTeams.value);

  // 【修改】获取当前选中的队伍名称
  const selectedTeamName = computed(() => rightDevice.value.teamName || '');

  // 【新增】计算当前选中名称在列表中的索引
  const currentIndex = computed(() => {
    const index = teamList.value.indexOf(selectedTeamName.value);
    // 如果找不到，默认返回0，防止 picker 报错
    return index > -1 ? index : 0;
  });

  return {
    teamList,
    selectedTeamName,
    currentIndex,
  };
}
