/*
 * ===================================================================
 * 文件: U2_components/P_6/P_6_C_3/P_6_C_3_control.ts (示例)
 * BOK编码: APP.L2.PART.BleConnectButtonControl#CTRL001@v2
 * 职责: 只负责将用户意图转换为命令，并发布到事件总线。
 * ===================================================================
*/
// U2_components/P_6/P_6_C_3/P_6_C_3_control.ts
import { useP_6_C_3Store } from './P_6_C_3_U4_STORE';
import { eventBus } from '../../../U15_event_bus/event_bus';

export function useP6C3Control() {
  const { availableDevices } = useP_6_C_3Store();

  const handleConnect = (device: UniApp.BluetoothDevice) => {
    if (device && device.deviceId) {
      console.log(`[P_6_C_3_control] Emitting CMD:CONNECT_DEVICE for ${device.deviceId}`);
      eventBus.emit('CMD:CONNECT_DEVICE', { deviceId: device.deviceId });
    }
  };

  return {
    availableDevices,
    handleConnect,
  };
}