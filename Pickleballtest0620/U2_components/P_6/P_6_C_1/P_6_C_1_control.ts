// U2_components/P_6/P_6_C_1/P_6_C_1_control.ts
import { reactive, watch } from 'vue';
import { useP3BluetoothStore } from '../../../U4_stores/Y_3';
import type { IProps, IState } from './P_6_C_1_STATE';

export function useControl(props: IProps) {
    const bluetoothStore = useP3BluetoothStore();
    
    // 使用 reactive 创建一个本地、响应式的 state 对象
    const state = reactive<IState>({
        isConnected: false,
        macAddress: null,
    });

    // 使用 watch 来监听 Pinia store 的变化，并同步到本地 state
    watch(() => bluetoothStore[props.deviceId], (deviceState) => {
        state.isConnected = deviceState.isConnected;
        // 假设 store 有 macAddress 字段
        state.macAddress = (deviceState as any).macAddress || null;
    }, { 
        immediate: true, // 立即执行一次，以获取初始状态
        deep: true       // 深度监听，确保嵌套属性变化也能被捕获
    });

    // 断开连接的逻辑直接在这里实现
    const handleDisconnect = () => {
        const mac = state.macAddress; // 从本地 state 读取 mac 地址
        if (!mac) {
            console.warn('设备未连接，无需断开');
            return;
        }

        console.log(`[CONTROL] 准备断开设备: ${mac}`);
        uni.closeBLEConnection({
            deviceId: mac,
            success: () => {
                console.log(`[CONTROL] 设备 ${mac} 断开成功`);
                // 手动更新 Store 状态
                bluetoothStore[props.deviceId].isConnected = false;
                (bluetoothStore[props.deviceId] as any).macAddress = null;
            },
            fail: (err: any) => {
                console.error(`[CONTROL] 断开设备 ${mac} 失败:`, err);
            },
        });
    };

    return {
        state, // 现在 state 是一个 IState 类型的响应式对象，而不是 ComputedRef
        handleDisconnect,
    };
}