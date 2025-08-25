/*
 * ===================================================================
 * 文件: U2_components/P_6/P_6_C_4/P_6_C_4_control.ts 
 * BOK编码: APP.L3.PART.BleScanButtonControl#CTRL002@v2
 * 职责: 只负责将用户的“手动扫描”意图转换为命令，并发布到事件总线。
 * 改动:
 * 1. 引入了全局的 `eventBus`。
 * 2. `handleClick` 函数现在只负责向事件总线发布一个 `CMD:MANUAL_SCAN` 命令，从而正确地将状态机推入 `scanning` 状态。
 * ===================================================================
*/
// U2_components/P_6/P_6_C_4/P_6_C_4_control.ts
import { useP_6_C_4Store } from './P_6_C_4_U4_STORE';
import { eventBus } from '../../../U15_event_bus/event_bus'; // ★★★ 引入事件总线 ★★★

export function useP6C4Control() {
  const { isScanning } = useP_6_C_4Store();

  /**
   * 处理扫描按钮的点击事件
   */
  const handleClick = () => {
    if (isScanning.value) return;

    console.log('[P_6_C_4_control] Scan button clicked. Emitting CMD:MANUAL_SCAN to event bus.');
    // ★★★ 核心修复: 发布命令到事件总线 ★★★
    eventBus.emit('CMD:MANUAL_SCAN');
  };

  return {
    isScanning,
    handleClick,
  };
}
