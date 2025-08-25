import { computed } from 'vue'; 
// 假设这是管理P_3页面蓝牙状态的中心store
import { useP3BluetoothStore } from '../../../U4_stores/Y_3';

/**
 * 为连接按钮 (P_3_C_7) 提供状态和逻辑
 */
export function useStore() {
  // 1. 连接到中心的蓝牙store
  const p3BluetoothStore = useP3BluetoothStore();

  // 2. 从中心store获取已选择的设备信息
  const selectedTeam1Device = computed(() => p3BluetoothStore.leftDevice);
  const selectedTeam2Device = computed(() => p3BluetoothStore.rightDevice);

  /**
   * 3. 定义一个函数，用于将最终确认的设备信息保存到中心store
   * (这里我们调用中心store的confirmConnection方法来执行)
   */
  const saveDevicesToStore = (team1Device: any, team2Device: any) => {
    p3BluetoothStore.confirmConnection();
    console.log("已将设备连接信息提交至Store", { team1Device, team2Device });
  };

  // 4. 返回所有 control.ts 需要的属性和方法
  return {
    selectedTeam1Device,
    selectedTeam2Device,
    saveDevicesToStore,
  };
}