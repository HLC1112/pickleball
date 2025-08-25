// FILE: src/U10_services/S_1/S_1_M_4_U2_components.ts
// 职责: 定义蓝牙服务对外的公共 API。作为UI和蓝牙服务之间的调度器(Dispatcher)。

import { bleControl } from './S_1_M_1_control';
import { useBluetoothStore } from '../../U4_stores/Y_3';
// 导入 DTO 和枚举
import { BLEBehavior, type DispatchPayloadDTO } from '../../U13_dto/P_3_DTO';

// 导出枚举，供其他文件（如 U10_service 接口）使用
export { BLEBehavior };

class BLEDispatcher {

    private scanTimeoutId: NodeJS.Timeout | null = null;

    /**
     * dispatch 方法现在接收一个类型安全的 DTO 对象。
     * @param payload - 符合 DispatchPayloadDTO 联合类型的 DTO 对象。
     */
    public async dispatch(payload: DispatchPayloadDTO): Promise<void> {
        const store = useBluetoothStore();
        
        console.log(`[S_1_M_4] Dispatching:`, payload);

        switch (payload.behavior) {
            case BLEBehavior.PAGE_3_INIT_SCAN:
            case BLEBehavior.MANUAL_SCAN:
                await this.handleScan(3000, store);
                break;
            
            case BLEBehavior.CONNECT_DEVICE:
                // 类型守卫确保 payload 在这里是 DeviceActionDTO
//                 await bleControl.stopScan();
                await bleControl.connect(payload.deviceId);
                break;

            case BLEBehavior.DISCONNECT_DEVICE:
                // 类型守卫确保 payload 在这里是 DeviceActionDTO
                await bleControl.disconnect(payload.deviceId);
                break;

            case BLEBehavior.SELECT_LEFT_TEAM:
                // 类型守卫确保 payload 在这里是 SelectTeamDTO
                store.selectLeftTeam(payload.teamName);
                break;

            case BLEBehavior.SELECT_RIGHT_TEAM:
                // 类型守卫确保 payload 在这里是 SelectTeamDTO
                store.selectRightTeam(payload.teamName);
                break;
            
            case BLEBehavior.PAGE_3_CLOSE:
                console.log("[S_1_M_4] Forwarding navigation for PAGE_3_CLOSE to router service.");
                break;

            default:
                // 通过 default 来处理 never 类型，确保所有 case 都被覆盖
                const exhaustiveCheck: never = payload;
                console.warn(`[S_1_M_4] Unknown behavior:`, exhaustiveCheck);
        }
    }

    private async handleScan(duration: number, store: ReturnType<typeof useBluetoothStore>) {
        if (store.isScanning) {
            console.log('[S_1_M_4] Scan already in progress.');
            return;
        }

        if (this.scanTimeoutId) {
            clearTimeout(this.scanTimeoutId);
        }
        
        store.clearUnconnectedList();

        // 检查并清理已连接但实际未工作的设备槽位
        if (store.leftDevice.deviceId && !store.leftDevice.isConnected) {
            console.log(`[S_1_M_4] Clearing stale left device slot: ${store.leftDevice.deviceId}`);
            store.clearDeviceSlot(store.leftDevice.deviceId);
        }
        if (store.rightDevice.deviceId && !store.rightDevice.isConnected) {
            console.log(`[S_1_M_4] Clearing stale right device slot: ${store.rightDevice.deviceId}`);
            store.clearDeviceSlot(store.rightDevice.deviceId);
        }

        store.setScanningState(true);
        bleControl.startScan();
        
        this.scanTimeoutId = setTimeout(async () => {
            console.log(`[S_1_M_4] Scan timeout after ${duration / 1000}s. Stopping scan.`);
            bleControl.stopScan();
            store.setScanningState(false);
            this.scanTimeoutId = null;
        }, duration);
    }
}

export const bleDispatcher = new BLEDispatcher();
