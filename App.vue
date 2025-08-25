<script setup lang="ts">
import { onLaunch, onShow, onHide } from '@dcloudio/uni-app';
import { CICDReporter } from '@/U7_utils/cicd_reporter';
import { bootBluetoothService } from '@/U10_service/S_1/S_1_M_0_boot';
import { initializeApp } from '@/U7_utils/app_boot';
// 【新增】导入新的音频服务启动函数
import { bootAudioService } from '@/U10_service/S_2/S_2_M_0_boot';
import { bootGpsService } from '@/U10_service/S_3/S_3_M_0_boot'; // ★★★ 1. 导入GPS启动函数 ★★★
import { startBleMachineBridge  } from '@/U14_FSM/bleMachine';
import { useBluetoothStore } from '@/U4_stores/Y_3'; 

// 在 setup 环境中，可以直接调用 onLaunch，这是 uni-app 和 Vue3 的标准用法
onLaunch(async () => {
	CICDReporter.setBase('http://127.0.0.1:8901');

  console.log('App 已启动 (在 setup 中)');
  
  // ★★★ 核心修复: 在应用启动时调用 store action ★★★
  const bluetoothStore = useBluetoothStore();
  bluetoothStore.selfCorrectState();
  
  // ✅ 先把 BLE 状态机启动并绑定桥
  const bleActor = startBleMachineBridge()
  console.log('BLE machine warm state:', bleActor.getSnapshot().value)
  
  // 这里的 useAutoLogin() 调用将能正确获取上下文并成功执行
  await initializeApp();

  // 在 App 启动时调用蓝牙服务启动流程
  console.log('[App] About to call bootBluetoothService()');
  bootBluetoothService();
  bootAudioService(); // 【新增】在 App 启动时调用音频服务启动流程
  bootGpsService();
  
});

onShow(() => {
  console.log('App 已显示 (在 setup 中)');
});

onHide(() => {
  console.log('App 已隐藏 (在 setup 中)');
});
</script>

<template>
  <!-- <BluetoothService /> -->
</template>
<style>
	
/* 样式部分不需要改变 */
</style>
<style>
  html,
  body {
    margin: 0;
    padding: 0;
    overflow: hidden;
    background-color: #000;
  }
  #app {
    height: 100vh;
    width: 100vw;
  }
</style>