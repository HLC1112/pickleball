// FILE: src/U2_components/P_3/P_3_C_2/P_3_C_2_U4_STORE.ts
// 职责: 作为 P_3_C_2 组件的 Store Facade。
// 从全局 Store 中派生出该组件所需的特定响应式状态。

import { computed } from 'vue';
// 导入新架构下的全局 Pinia store
import { useBluetoothStore } from '../../../U4_stores/Y_3';
import { storeToRefs } from 'pinia';

export function useP3C2Store() {
  const btStore = useBluetoothStore();
  // 使用 storeToRefs 保持响应性
  const { leftDevice } = storeToRefs(btStore);

  // 计算连接状态文本
  const connectionState = computed(() => 
    leftDevice.value.isConnected ? 'connected' : 'disconnected'
  );

  // 计算显示的队伍名称
  const teamName = computed(() => leftDevice.value.teamName ?? '队伍1');

  // 根据连接状态计算显示的卡片图片
  const cardImage = computed(() => 
    leftDevice.value.isConnected 
      ? '/static/images/P_3_E_3_connected.png' 
      : '/static/images/P_3_E_3.png'
  );

  return {
    connectionState,
    teamName,
    cardImage,
  };
}
