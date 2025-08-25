<!-- U1_pages/P_6.vue -->
<template>
  <div class="page-container">
    <div class="content-wrapper" :style="pageStyle">
      <div class="background"></div>
      <div class="page-title">趣味时间设置</div>
      <div class="roc-title roc1-title">ROC 1</div>
      <div class="roc-mac-title roc1-mac-title">Mac 地址:</div>
      <div class="roc-title roc2-title">ROC 2</div>
      <div class="roc-mac-title roc2-mac-title">Mac 地址:</div>
      <div class="available-devices-title">可用设备:</div>

      <P_6_C_1 deviceId="leftDevice" />
      <P_6_C_2 deviceId="rightDevice" />
      <P_6_C_3 />
      <P_6_C_5 />
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue';
import { useViewportScaler } from '../U7_utils/Z_1';
import { useP3BluetoothStore } from '../U4_stores/Y_3';

import P_6_C_1 from '../U2_components/P_6/P_6_C_1/P_6_C_1.vue';
import P_6_C_2 from '../U2_components/P_6/P_6_C_2/P_6_C_2.vue';
import P_6_C_3 from '../U2_components/P_6/P_6_C_3/P_6_C_3.vue';
import P_6_C_5 from '../U2_components/P_6/P_6_C_5/P_6_C_5.vue';

const { pageStyle } = useViewportScaler(393, 852);
const bluetoothStore = useP3BluetoothStore();

onMounted(() => {
    console.log('[P_6 页面] 页面加载，开始初始化蓝牙并发现设备...');
    bluetoothStore.initializeAndDiscover();
});
</script>

<style scoped>
/* 您的样式保持不变 */
.page-container {
  width: 100vw;
  height: 100vh;
  background-color: rgba(239, 239, 239, 1);
  display: flex;
  justify-content: center;
  align-items: center;
}
.content-wrapper {
  position: relative;
  width: 393px;
  height: 852px;
  overflow: hidden;
}
.background {
  width: 393px;
  height: 852px;
  line-height: 20px;
  background-color: rgba(239, 239, 239, 1);
  color: rgba(16, 16, 16, 1);
  font-size: 14px;
  text-align: center;
  font-family: 'PingFangSC-regular';
  position: absolute;
}
.page-title {
  left: 42px;
  top: 85px;
  width: 311px;
  height: 39px;
  line-height: 39px;
  color: rgba(0, 0, 0, 1);
  font-size: 28px;
  text-align: left;
  font-family: 'SourceHanSansSC-bold';
  position: absolute;
}
.roc-title {
  width: 73px;
  height: 33px;
  line-height: 25px;
  background-color: rgba(222, 134, 143, 1);
  color: rgba(0, 0, 0, 1);
  font-size: 18px;
  text-align: center;
  font-family: 'SourceHanSansSC-black';
  position: absolute;
}
.roc1-title { left: 42px; top: 183px; }
.roc2-title { left: 42px; top: 326px; }
.roc-mac-title {
  width: 110px;
  height: 23px;
  line-height: 23px;
  color: rgba(0, 0, 0, 1);
  font-size: 16px;
  text-align: left;
  font-family: 'PingFangSC-regular';
  position: absolute;
}
.roc1-mac-title { left: 42px; top: 235px; }
.roc2-mac-title { left: 42px; top: 378px; }
.available-devices-title {
  left: 46px;
  top: 476px;
  width: 150px;
  height: 25px;
  line-height: 25px;
  color: rgba(51, 51, 51, 1);
  font-size: 18px;
  text-align: left;
  font-family: 'PingFangSC-regular';
  position: absolute;
}
</style>
