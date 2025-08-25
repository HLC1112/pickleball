<template>
  <div class="page-container">
    <div class="P_1" :style="pageStyle">
      <div class="P_1_E_1"></div>
      <div class="P_1_E_2"></div>
      
      <P_1_C_1 @show-login-popup="handleShowLogin" />
      <P_1_C_2 @show-login-popup="handleShowLogin" />
      <P_1_C_3 @show-login-popup="handleShowLogin" />
      <P_1_C_4 @show-login-popup="handleShowLogin" />
      <P_1_C_5 @show-login-popup="handleShowLogin" />
      <P_1_C_6 @show-login-popup="handleShowLogin" />
      <P_1_C_7 @show-login-popup="handleShowLogin" />
      <P_1_C_8 v-if="isPopupVisible('P_1_C_8')" @close="hidePopup('P_1_C_8')" @login-state-change="handleLoginStateChange"/>
    </div>
  </div>
</template>


<script setup lang="ts">
import { nextTick } from 'vue';
import { onShow } from '@dcloudio/uni-app';
import { useViewportScaler } from '../U7_utils/Z_1';
import { usePopup } from '../U7_utils/Z_2';
import { appNavigate } from '../U5_router/U5_router';
const { pageStyle } = useViewportScaler(394, 854);
import { useUserStore } from '../U4_stores/Y_1';
import { useBluetoothStore } from '../U4_stores/Y_3';

import P_1_C_1 from '../U2_components/P_1/P_1_C_1/P_1_C_1.vue';
import P_1_C_2 from '../U2_components/P_1/P_1_C_2/P_1_C_2.vue';
import P_1_C_3 from '../U2_components/P_1/P_1_C_3/P_1_C_3.vue';
import P_1_C_4 from '../U2_components/P_1/P_1_C_4/P_1_C_4.vue';
import P_1_C_5 from '../U2_components/P_1/P_1_C_5/P_1_C_5.vue';
import P_1_C_6 from '../U2_components/P_1/P_1_C_6/P_1_C_6.vue';
import P_1_C_7 from '../U2_components/P_1/P_1_C_7/P_1_C_7.vue';
import P_1_C_8 from '../U2_components/P_1/P_1_C_8/P_1_C_8.vue';

const { isPopupVisible, showPopup, hidePopup } = usePopup();
const userStore = useUserStore()

// ★★★ 新增: Main Screen Flow 逻辑 ★★★
onShow(() => {
  console.log('[P_1.vue] onShow hook executed.');
});

const handleShowLogin = () => {
  showPopup('P_1_C_8');
};

const handleLoginStateChange = async (isSuccess: boolean) => {
  if (isSuccess) {
    console.log('[P_1.vue] Login successful. Closing popup and preparing to navigate...');
    console.log('[P_1.vue] Game initialized successfully.');
    
    // 1. 关闭登录弹窗
    hidePopup('P_1_C_8');
    
    // 2. 等待DOM更新
    await nextTick();
    
    // ✅ *** 核心修复 2: 将连接检查逻辑移到这里 ***
    console.log('[P_1.vue] Checking ROC connection status after login...');
    const bluetoothStore = useBluetoothStore();

    // 对应流程图中的 "Both Connected?" 决策点
    if (bluetoothStore.leftDevice.isConnected && bluetoothStore.rightDevice.isConnected) {
      console.log('[P_1.vue] Both devices are already connected. Navigating directly to Game Page (P_4)...');
      // 如果设备已连接，直接进入游戏页面
      // 根据路由表, P_1_C_1 指向 P_4
      appNavigate('P_1_C_4'); 
    } else {
      console.log('[P_1.vue] Devices not connected. Navigating to Auto Connection Screen (P_3)...');
      // 如果设备未连接，引导用户去自动连接页面
      
    }

  } else {
    console.log('[P_1.vue] Login failed. The popup will remain visible.');
  }
};

</script>

<style scoped>
.page-container {
  width: 100vw;
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
}
.page-container::before {
content: "";
position: absolute;
top: 0;
left: 0;
width: 100%;
height: 100%;
background: url('/static/images/P_1_E_22.png');
background-size: cover;
background-position: center;
filter: blur(5px);
}
.P_1 {
  position: relative;
  overflow: hidden;
  width: 394px;
  height: 854px;
}
.content-wrapper {
  position: relative;
  width: 100%;
  height: 100%;
  z-index: 2;
}
.P_1_E_1 {
  position: absolute;
  top: 0;
  left: 0;
  background: url('/static/images/P_1_E_1.png');
  width: 100%;
  height: 100%;
  z-index: 1;
}

.P_1_E_2 {
  position: absolute;
  left: 79px;
  top: 138px;
  background: url('/static/images/P_1_E_2.png');
  background-size: contain;
  background-repeat: no-repeat;
  background-position: center;
  width: 236px;
  height: 118px;
  z-index: 2;
}

.P_1_E_11 {
  position: absolute;
  left: 118px;
  top: 289px;
  width: 171px;
  height: 22px;
  line-height: 22px;
  color: rgba(255,255,255,1);
  font-size: 20px;
  text-align: left;
  font-family: 'PingFangSC-black';
  z-index: 4;
}

.P_1_E_14 {
  position: absolute;
  left: 87px;
  top: 462px;
  width: 228px;
  height: 20px;
  line-height: 20px;
  color: rgba(189,49,36,1);
  font-size: 14px;
  text-align: left;
  font-family: 'PingFangSC-regular';
  z-index: 4;
}

</style>
