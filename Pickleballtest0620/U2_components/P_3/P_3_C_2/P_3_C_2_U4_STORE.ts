import { computed } from 'vue';
// 假设这是管理P_3页面蓝牙状态的中心store
import { useP3BluetoothStore } from '../../../U4_stores/Y_3'; 

/**
 * 为左侧设备连接状态组 (P_3_C_2) 提供状态和逻辑
 */
export function useStore() {
  const p3BluetoothStore = useP3BluetoothStore();

  // 根据需求 P_3_C_2: 监听连接成功，更新图片、队伍名称和状态文本
  // 图片路径根据连接状态改变
  const imageSrc = computed(() => {
    return p3BluetoothStore.leftDevice.isConnected 
      ? './static/images/P_3_E_3_1.png' // 连接成功后的图片
      : './static/images/P_3_E_3.png';     // 默认图片
  });

  // 队伍名称，对应 P_3_E_4
  const teamName = computed(() => p3BluetoothStore.leftDevice.teamName);

  // 连接状态文本，对应 P_3_E_5
  const connectionText = computed(() => {
    return p3BluetoothStore.leftDevice.isConnected ? '已连接' : '未连接';
  });

  return {
    imageSrc,
    teamName,
    connectionText,
  };
}