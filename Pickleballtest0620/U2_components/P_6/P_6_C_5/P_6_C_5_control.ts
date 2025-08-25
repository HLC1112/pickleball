import { useP3BluetoothStore } from '../../../U4_stores/Y_3';
import { useRouter } from './P_6_C_5_U5_router';

export function useControl() {
  const bluetoothStore = useP3BluetoothStore();
  const { goBack } = useRouter();

  const handleClick = () => {
    // 1. 调用 Store 中已有的确认函数
    bluetoothStore.confirmConnection();
    // 2. 导航到下一页
    goBack(); 
  };

  return {
    handleClick,
  };
}