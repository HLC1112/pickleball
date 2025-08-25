/*
 * ===================================================================
 * 文件: U2_components/P_6/P_6_C_2/P_6_C_2_control.ts (已修改)
 * BOK编码: APP.L2.PART.BleForgetButtonControl#CTRL004@v2
 * 职责: 将用户的“忘记设备”意图转换为命令，并发布到事件总线。
 * ===================================================================
*/
// U2_components/P_6/P_6_C_2/P_6_C_2_control.ts
import { useP_6_C_2Store } from './P_6_C_2_U4_STORE';
import { eventBus } from '../../../U15_event_bus/event_bus';

export function useP6C2Control() {
  const { roc2State } = useP_6_C_2Store();

  const handleDisconnect = () => {
    const deviceId = roc2State.value.rawDeviceId;
    if (deviceId) {
      console.log(`[P_6_C_2_control] Emitting CMD:FORGET_ROC for ${deviceId}.`);
      eventBus.emit('CMD:FORGET_ROC', { deviceId: deviceId, position: 2 });
    } else {
      console.warn('[P_6_C_2_control] No deviceId to forget.');
    }
  };

  return {
    state: roc2State,
    handleDisconnect,
  };
}