// FILE: src/U2_components/P_3/P_3_C_7/P_3_C_7_U4_STORE.ts
// 职责: 作为 P_3_C_7 组件的 Store Facade。

import { computed } from 'vue';
import { useBluetoothStore } from '../../../U4_stores/Y_3';
import { storeToRefs } from 'pinia';

export function useP3C7Store() {
  const btStore = useBluetoothStore();
  const { leftDevice, rightDevice } = storeToRefs(btStore);

  /**
   * 布尔值:表示是否两个设备都已连接。
   */
  const areBothDevicesConnected = computed(() =>
    leftDevice.value.isConnected && rightDevice.value.isConnected
  );

  return {
    areBothDevicesConnected,
  };
}
