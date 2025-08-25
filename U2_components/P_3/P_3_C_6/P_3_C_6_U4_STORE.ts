// FILE: src/U2_components/P_3/P_3_C_6/P_3_C_6_U4_STORE.ts
// 职责: 作为 P_3_C_6 组件的 Store Facade。

import { computed } from 'vue';
import { useBluetoothStore } from '../../../U4_stores/Y_3';
import { storeToRefs } from 'pinia';

export function useP3C6Store() {
  const btStore = useBluetoothStore();
  // 从全局 store 中获取 isScanning 状态
  const { isScanning } = storeToRefs(btStore);

  return {
    isSearching: isScanning, // 将 isScanning 暴露为 isSearching 以匹配旧代码
  };
}
