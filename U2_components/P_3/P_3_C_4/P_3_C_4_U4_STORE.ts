// FILE: src/U2_components/P_3/P_3_C_4/P_3_C_4_U4_STORE.ts
// 职责: 作为 P_3_C_4 组件的 Store Facade。
// 从全局 Store 中派生出该组件所需的特定响应式状态。

import { computed } from 'vue';
import { useBluetoothStore } from '../../../U4_stores/Y_3';
import { storeToRefs } from 'pinia';

export function useP3C4Store() {
  const btStore = useBluetoothStore();
  // 使用 storeToRefs 保持对 rightDevice 的响应性
  const { rightDevice } = storeToRefs(btStore);

  // 计算连接状态文本
  const connectionState = computed(() =>
    rightDevice.value.isConnected ? 'connected' : 'disconnected'
  );

  // 计算显示的队伍名称
  const teamName = computed(() => rightDevice.value.teamName ?? '队伍2');

  // 根据连接状态计算显示的卡片图片
  const cardImage = computed(() =>
    rightDevice.value.isConnected
      ? '/static/images/P_3_E_7_connected.png'
      : '/static/images/P_3_E_7.png'
  );

  return {
    connectionState,
    teamName,
    cardImage,
  };
}
