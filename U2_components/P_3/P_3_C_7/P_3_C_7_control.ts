// FILE: src/U2_components/P_3/P_3_C_7/P_3_C_7_control.ts
// 职责: P_3_C_7 组件的逻辑控制器。

import { ref } from 'vue';
import { useP3C7Store } from './P_3_C_7_U4_STORE';
import { useRouter } from './P_3_C_7_U5_router';
import { useBluetoothStore } from '../../../U4_stores/Y_3';

export function useP3C7Control() {
  // 1. 从 Store 和 Router Facade 获取所需依赖
  const { areBothDevicesConnected } = useP3C7Store();
  const { navigateToP7 } = useRouter();

  // 2. 管理按钮的本地状态
  const isSaving = ref(false);
    const btStore = useBluetoothStore();

  /**
   * 处理按钮点击事件，暴露给 .vue 文件
   */
  const handleClick = async () => {
    if (isSaving.value) return;

    isSaving.value = true;
    console.log('[P_3_C_7_control] "LET\'S ROC!" button clicked. Checking connections...');

    try {
      // 3. 检查来自 store 的连接状态
      if (areBothDevicesConnected.value) {
		  console.log(`[P_3_C_7_control] Team Selection Confirmed -> Left Team: '${btStore.leftDevice.teamName}', Right Team: '${btStore.rightDevice.teamName}'`);
        console.log('[P_3_C_7_control] Both devices are connected. Navigating...');
        navigateToP7();
      } else {
        // 在实际应用中，这里应该调用一个全局的 UI 通知服务
        console.warn('[P_3_C_7_control] Connection check failed. Not all devices are connected.');
        uni.showToast({
          title: 'Incomplete device connection',
          icon: 'none',
          duration: 2000
        });
      }
    } catch (error) {
      console.error('[P_3_C_7_control] Error during handle click:', error);
    } finally {
      // 4. 无论成功与否，最终都恢复按钮状态
      isSaving.value = false;
    }
  };

  return {
    isSaving,
    handleClick,
  };
}