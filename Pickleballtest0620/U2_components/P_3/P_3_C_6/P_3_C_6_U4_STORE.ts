import { computed } from 'vue';
// 假设这是管理P_3页面蓝牙状态的中心store
import { useP3BluetoothStore } from '../../../U4_stores/Y_3';

/**
 * 为蓝牙等待连接组件 (P_3_C_6) 提供状态和逻辑
 */
export function useStore() {
  const p3BluetoothStore = useP3BluetoothStore();

  // 根据需求 P_3_C_6: 显示监听到但未被连接的设备
  // 从中心store获取未连接的设备列表
  const unconnectedDevices = computed(() => p3BluetoothStore.unconnectedDevices);

  return {
    unconnectedDevices,
  };
}