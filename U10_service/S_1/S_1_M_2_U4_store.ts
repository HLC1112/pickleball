/*
 * ===================================================================
 * 文件: U10_service/S_1/S_1_M_2_U4_store.ts (新文件)
 * BOK编码: APP.L3.ADAPTER.FSM_StoreConnector#ADP002@v1
 * 职责: 订阅事件总线，并将事件转换为对 Store 的状态更新调用。
 * ===================================================================
*/
// U10_service/S_1/S_1_M_2_U4_store.ts

import { eventBus } from '../../U15_event_bus/event_bus';
import { useBluetoothStore } from '../../U4_stores/Y_3';

export function initializeStoreConnector() {
    console.log('[Store Connector] Initializing...');
    const store = useBluetoothStore();

    eventBus.on('EVT:DEVICE_DISCOVERED', ({ device }) => {
        store.addUnconnectedDevice(device);
    });

    eventBus.on('EVT:DEVICE_CONNECTED', ({ deviceId }) => {
        const discoveredDevice = store.unconnectedDevices.find(d => d.deviceId === deviceId);
        if (discoveredDevice) {
            if (!store.leftDevice.deviceId) {
                store.assignDeviceToLeftSlot(discoveredDevice);
            } else if (!store.rightDevice.deviceId) {
                store.assignDeviceToRightSlot(discoveredDevice);
            }
        }
        store.setDeviceConnectionStatus(deviceId, true);
    });

    eventBus.on('EVT:DEVICE_DISCONNECTED', ({ deviceId }) => {
        store.setDeviceConnectionStatus(deviceId, false);
    });

    console.log('[Store Connector] Now listening to event bus.');
}