/*
 * ===================================================================
 * 文件: U2_components/P_6/P_6_C_1/P_6_C_1_control.ts (已修改)
 * BOK编码: APP.L2.PART.BleForgetButtonControl#CTRL003@v2
 * 职责: 将用户的“忘记设备”意图转换为命令，并发布到事件总线。
 * ===================================================================
*/
// U2_components/P_6/P_6_C_1/P_6_C_1_control.ts
import { useP_6_C_1Store } from './P_6_C_1_U4_STORE';
import { eventBus } from '../../../U15_event_bus/event_bus';

export function useP6C1Control() {
  const { roc1State } = useP_6_C_1Store();

  const handleDisconnect = () => {
    const deviceId = roc1State.value.rawDeviceId;
    if (deviceId) {
      console.log(`[P_6_C_1_control] Emitting CMD:FORGET_ROC for ${deviceId}.`);
      eventBus.emit('CMD:FORGET_ROC', { deviceId: deviceId, position: 1 });
    } else {
      console.warn('[P_6_C_1_control] No deviceId to forget.');
    }
  };

  return {
    state: roc1State,
    handleDisconnect,
  };
}