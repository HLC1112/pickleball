/*
 * ===================================================================
 * 文件: U4_stores/Y_3.ts (已重构)
 * BOK编码: DBS.L0.SCHEMA.BluetoothState#SCH002@v2.1
 * 职责: 作为蓝牙状态的唯一真实来源 (Single Source of Truth)。
 * 改动:
 * 1. 【最终修复】移除了独立的 `selfCorrectStoreState` 函数。
 * 2. 新增了一个名为 `selfCorrectState` 的 `action`。
 * 3. 将“自我修正”的逻辑完全封装在这个新的 action 内部，确保了功能的内聚性和模块的稳定性。
 * ===================================================================
*/
// U4_stores/Y_3.ts
import { defineStore } from 'pinia';
import { useStorage } from '@vueuse/core';

// ★★★ 新增：定义颜色选项的接口 ★★★
export interface ColorOption {
  colorId: number;
  colorCode: string;
  colorName: string;
}

interface RocDevice {
    deviceId: string | null;
    name: string | null;
    teamName: string | null;
    isConnected: boolean;
    position: 1 | 2; 
	colorCode: string | null; // <--- 新增
}

interface BluetoothState {
    leftDevice: RocDevice;
    rightDevice: RocDevice;
    unconnectedDevices: UniApp.BluetoothDevice[];
    isScanning: boolean;
    availableTeams: string[];
    availableColors: ColorOption[]; // ★★★ 新增状态 ★★★
}


/**
 * 【新增】辅助函数：规范化队伍名称
 * 确保传入的名称是标准的 "Color Team" 格式。
 * e.g., "red" -> "Red Team", "Blue Team" -> "Blue Team"
 * @param name - 原始名称
 * @returns 规范化后的名称
 */
function normalizeTeamName(name: string | null | undefined): string {
    if (!name) return '';
    const trimmedName = name.trim();
    if (trimmedName && !trimmedName.toLowerCase().includes('team')) {
        const capitalized = trimmedName.charAt(0).toUpperCase() + trimmedName.slice(1);
        return `${capitalized} Team`;
    }
    return trimmedName;
}

export const useBluetoothStore = defineStore('bluetooth', {
    state: (): BluetoothState => ({
        leftDevice: useStorage<RocDevice>('roc_left_device_v6', {
            deviceId: null, name: null, teamName: 'Blue Team', isConnected: false, position: 1, colorCode: '#0000FF'
        }),
        rightDevice: useStorage<RocDevice>('roc_right_device_v6', {
            deviceId: null, name: null, teamName: 'Red Team', isConnected: false, position: 2, colorCode: '#FF0000'
        }),
		availableTeams: ['Blue Team', 'Red Team', 'Black Team', 'White Team', 'Orange Team', 'Pink Team'],
		availableColors: [], // ★★★ 初始化为空数组 ★★★
        unconnectedDevices: [],
        isScanning: false,
    }),
    getters: {
        getDeviceById: (state) => (deviceId: string) => {
            if (state.leftDevice.deviceId === deviceId) return state.leftDevice;
            if (state.rightDevice.deviceId === deviceId) return state.rightDevice;
            return null;
        }
    },
    actions: {
        // --- 纯粹的状态变更器 ---
		/**
         * @description 新增：设置设备的颜色代码
         */
        setDeviceColor(position: 1 | 2, colorCode: string) {
            if (position === 1) {
                this.leftDevice.colorCode = colorCode;
            } else {
                this.rightDevice.colorCode = colorCode;
            }
        },
        setScanningState(scanning: boolean) { this.isScanning = scanning; },
        addUnconnectedDevice(device: UniApp.BluetoothDevice) {
            const isExisting = this.unconnectedDevices.some(d => d.deviceId === device.deviceId);
            const isConnected = this.leftDevice.deviceId === device.deviceId || this.rightDevice.deviceId === device.deviceId;
            if (!isExisting && !isConnected) { this.unconnectedDevices.push(device); }
        },
        clearUnconnectedList() { this.unconnectedDevices = []; },
        setDeviceConnectionStatus(deviceId: string, isConnected: boolean) {
            if (this.leftDevice.deviceId === deviceId) this.leftDevice.isConnected = isConnected;
            else if (this.rightDevice.deviceId === deviceId) this.rightDevice.isConnected = isConnected;
        },
        assignDeviceToLeftSlot(device: UniApp.BluetoothDevice) {
            this.leftDevice.deviceId = device.deviceId;
            this.leftDevice.name = device.name || null;
            this.leftDevice.isConnected = true;
            this.unconnectedDevices = this.unconnectedDevices.filter(d => d.deviceId !== device.deviceId);
        },
        assignDeviceToRightSlot(device: UniApp.BluetoothDevice) {
            this.rightDevice.deviceId = device.deviceId;
            this.rightDevice.name = device.name || null;
            this.rightDevice.isConnected = true;
            this.unconnectedDevices = this.unconnectedDevices.filter(d => d.deviceId !== device.deviceId);
        },
        clearLeftSlot() {
            this.leftDevice.deviceId = null; this.leftDevice.name = null; this.leftDevice.isConnected = false;
        },
        clearRightSlot() {
            this.rightDevice.deviceId = null; this.rightDevice.name = null; this.rightDevice.isConnected = false;
        },
        // 新增一个 action 用于彻底清除设备槽位信息。
        clearDeviceSlot(deviceId: string) {
          if (this.leftDevice.deviceId === deviceId) {
            console.log(`[BluetoothStore] Clearing left device slot (was ${deviceId}).`);
            this.leftDevice.deviceId = null;
            this.leftDevice.name = null;
            this.leftDevice.isConnected = false;
            // teamName 可以保留，因为它是用户选择的
          } else if (this.rightDevice.deviceId === deviceId) {
            console.log(`[BluetoothStore] Clearing right device slot (was ${deviceId}).`);
            this.rightDevice.deviceId = null;
            this.rightDevice.name = null;
            this.rightDevice.isConnected = false;
          }
        },
        selectLeftTeam(teamName: string) { this.leftDevice.teamName = normalizeTeamName(teamName); },
        selectRightTeam(teamName: string) { this.rightDevice.teamName = normalizeTeamName(teamName); },

        /**
         * ★★★ 新增 Action: 设置可选的颜色列表 ★★★
         */
        setAvailableColors(colors: ColorOption[]) {
            console.log('[BluetoothStore] Setting available colors:', colors);
            this.availableColors = colors;
        },
		
		
        // ★★★ 核心修复: 将自我修正逻辑移入 action ★★★
        selfCorrectState() {
            if (this.leftDevice.teamName === this.rightDevice.teamName) {
                console.warn(`[Store Self-Correction] Detected invalid state. Resetting right team name.`);
                // 找到一个与左队不同的可用队名
                const newRightTeamName = this.availableTeams.find((name: any): any => name !== this.leftDevice.teamName) || 'Red Team';
                this.rightDevice.teamName = newRightTeamName;
            }
        }
    }
});