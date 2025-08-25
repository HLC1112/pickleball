/*
 * ===================================================================
 * 文件: U10_service/S_1/S_1_M_0_boot.ts
 * BOK编码: APP.L3.MODULE.BleServiceBoot#BOOT001@v2
 * 职责: 启动蓝牙服务，现在只负责初始化底层硬件适配器并向事件总线发布启动命令。
 * ===================================================================
*/
// U10_service/S_1/S_1_M_0_boot.ts
import { eventBus } from '../../U15_event_bus/event_bus';
import { bleControl } from './S_1_M_1_control';
import { initializeStoreConnector } from './S_1_M_2_U4_store';
import { initializeRocBridge } from './S_1_M_3_roc_bridge'; // ⬅️ 新增

/**
 * 启动蓝牙服务
 */
export async function bootBluetoothService() {
  console.log('[Boot] (entered) bootBluetoothService called');
  console.log('[Boot] Starting Bluetooth Service boot sequence...');
  try {
    await bleControl.initialize();
    console.log('[Boot] Bluetooth native listeners initialized.');

    initializeStoreConnector();
	initializeRocBridge(); // ⬅️ 新增：监听连接/断开/通知并调用后端

    eventBus.emit('CMD:START_AUTO_CONNECT');
  } catch (error) {
    console.error('[Boot] Failed to initialize bluetooth service core.', error);
  }
}