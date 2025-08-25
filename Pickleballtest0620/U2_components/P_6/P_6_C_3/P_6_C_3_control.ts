// U2_components/P_6/P_6_C_3/P_6_C_3_control.ts
import { computed } from 'vue';
import { useP3BluetoothStore } from '../../../U4_stores/Y_3';

export function useControl() {
    const bluetoothStore = useP3BluetoothStore();

    // 直接从 store 获取可用设备列表
    const availableDevices = computed(() => bluetoothStore.unconnectedDevices);

    // 连接设备的逻辑在这里实现
    const handleConnect = (device: any) => {
        if (!device || !device.deviceId) {
            console.error('[CONTROL] 无效的设备信息');
            return;
        }

        console.log(`[CONTROL] 准备连接设备: ${device.deviceId}`);
        uni.createBLEConnection({
            deviceId: device.deviceId,
            success: () => {
                console.log(`[CONTROL] 设备 ${device.deviceId} 连接成功`);
                
                // 连接成功后，更新 Store 状态
                // 1. 分配到第一个可用的槽位
                const slotToAssign = !bluetoothStore.leftDevice.isConnected ? 'leftDevice' : !bluetoothStore.rightDevice.isConnected ? 'rightDevice' : null;

                if (slotToAssign) {
                    bluetoothStore[slotToAssign].isConnected = true;
                    (bluetoothStore[slotToAssign] as any).macAddress = device.deviceId; // 假设存储mac地址
                    (bluetoothStore[slotToAssign] as any).teamName = device.name; // 假设存储设备名称
                    
                    // 2. 从可用设备列表中移除
                    const index = bluetoothStore.unconnectedDevices.findIndex(d => d.deviceId === device.deviceId);
                    if (index > -1) {
                        bluetoothStore.unconnectedDevices.splice(index, 1);
                    }
                } else {
                    console.warn('[CONTROL] 没有可用的连接槽位');
                    // 如果没有槽位，最好也断开刚刚建立的连接
                    uni.closeBLEConnection({ deviceId: device.deviceId });
                }
            },
            fail: (err: any) => {
                console.error(`[CONTROL] 连接设备 ${device.deviceId} 失败:`, err);
            }
        });
    };

    return {
        availableDevices,
        handleConnect,
    };
}