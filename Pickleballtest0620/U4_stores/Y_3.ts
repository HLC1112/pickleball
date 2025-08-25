// U4_stores/P_3_bluetooth_store.ts

import { ref } from 'vue';
import { defineStore } from 'pinia';

// uni-app 和 plus aPI 的声明
declare const uni: any;
declare const plus: any;

// 日志函数类型
type LogFn = (...args: any[]) => void;

// #region 蓝牙底层工具函数 (您提供的代码)
// 这里保留了您提供的所有底层蓝牙操作函数

/**
 * 请求 Android 权限
 */
export function requestAndroidPermissions(): Promise<void> {
  return new Promise<void>((resolve) => {
    const sysInfo = uni.getSystemInfoSync();
    if (sysInfo.platform !== 'android' || !sysInfo.appPlus) {
      resolve();
      return;
    }
    const main = plus.android.runtimeMainActivity();
    const ActivityCompat = plus.android.importClass('androidx.core.app.ActivityCompat');
    const BuildVersion = plus.android.importClass('android.os.Build$VERSION');
    const permissionList: string[] = [];
    if (BuildVersion.SDK_INT >= 31) {
      permissionList.push('android.permission.BLUETOOTH_SCAN', 'android.permission.BLUETOOTH_CONNECT');
    } else {
      permissionList.push('android.permission.ACCESS_FINE_LOCATION');
    }
    if (permissionList.length === 0) {
      resolve();
      return;
    }
    ActivityCompat.requestPermissions(main, permissionList, 0);
    setTimeout(() => resolve(), 1000);
  });
}

/**
 * 打开蓝牙模块
 */
export function openBluetoothAdapter(logFn?: LogFn): Promise<any> {
  return new Promise((resolve, reject) => {
    uni.openBluetoothAdapter({
      success: (res: any) => {
        logFn && logFn('openBluetoothAdapter success:', res);
        resolve(res);
      },
      fail: (err: any) => {
        logFn && logFn('openBluetoothAdapter fail:', err);
        reject(err);
      }
    });
  });
}

/**
 * 获取本机蓝牙适配器状态
 */
export function getBluetoothAdapterState(logFn?: LogFn): Promise<any> {
  return new Promise((resolve, reject) => {
    uni.getBluetoothAdapterState({
      success: (res: any) => {
        logFn && logFn('getBluetoothAdapterState success:', res);
        resolve(res);
      },
      fail: (err: any) => {
        logFn && logFn('getBluetoothAdapterState fail:', err);
        reject(err);
      }
    });
  });
}

/**
 * 开始搜索附近的蓝牙外围设备
 */
export function startBluetoothDiscovery(logFn?: LogFn): Promise<any> {
  return new Promise((resolve, reject) => {
    uni.startBluetoothDevicesDiscovery({
      allowDuplicatesKey: false,
      success: (res: any) => {
        logFn && logFn('startBluetoothDevicesDiscovery success:', res);
        resolve(res);
      },
      fail: (err: any) => {
        logFn && logFn('startBluetoothDevicesDiscovery fail:', err);
        reject(err);
      }
    });
  });
}
// #endregion

// --- Pinia Store 定义 ---
export const useP3BluetoothStore = defineStore('p3Bluetooth', () => {
  // --- State: 定义页面所需的状态 ---

  // 左侧设备状态
  const leftDevice = ref({
    isConnected: false,
    teamName: '队伍1' as string | null,
    // 其他设备信息...
  });

  // 右侧设备状态
  const rightDevice = ref({
    isConnected: false,
    teamName: '队伍2' as string | null,
    // 其他设备信息...
  });

  // 模拟可选的队伍列表
  const availableTeams = ref(['队伍1', '队伍2', '队伍3', '队伍4']);
  
  // 监听到但未连接的设备列表
  const unconnectedDevices = ref<any[]>([]);

  // --- Actions: 定义操作状态的方法 ---

  /**
   * 初始化蓝牙，开始搜索并监听设备
   */
  async function initializeAndDiscover() {
    try {
      await requestAndroidPermissions();
      await openBluetoothAdapter(console.log);
      const state = await getBluetoothAdapterState(console.log);
      if (state.available) {
        await startBluetoothDiscovery(console.log);
        
        // 关键：监听寻找到新设备的事件
        uni.onBluetoothDeviceFound((res: any) => {
          console.log('发现新设备:', res.devices);
          // 将新发现的设备加入未连接列表
          // 这里可以添加过滤逻辑，例如只显示特定名称的设备
          unconnectedDevices.value.push(...res.devices);
        });
      }
    } catch (error) {
      console.error('蓝牙初始化失败:', error);
    }
  }

  /**
   * 为左侧选择器选择队伍
   * @param teamName 队伍名称
   */
  function selectLeftTeam(teamName: string) {
    leftDevice.value.teamName = teamName;
    // 这里可以添加连接设备的逻辑
  }
  
  /**
   * 为右侧选择器选择队伍
   * @param teamName 队伍名称
   */
  function selectRightTeam(teamName: string) {
    rightDevice.value.teamName = teamName;
     // 这里可以添加连接设备的逻辑
  }

  /**
   * 最终确认连接
   */
  function confirmConnection() {
    console.log('连接已确认:', {
      left: leftDevice.value,
      right: rightDevice.value,
    });
    // 在这里可以添加将连接信息持久化或发送到服务器的逻辑
  }

  // --- 返回State和Actions ---
  return {
    leftDevice,
    rightDevice,
    availableTeams,
    unconnectedDevices,
    initializeAndDiscover,
    selectLeftTeam,
    selectRightTeam,
    confirmConnection,
  };
});