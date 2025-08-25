// U1_pages/P_5.vue
<template>
  <div class="page-container">
    <div class="content-wrapper" :style="pageStyle">
      <div class="root-element"></div>
      <div class="logo"></div>
      <div class="page-title">{{ labels.pageTitle }}</div>
      <div class="voice-label">{{ labels.voice }}</div>
      <div class="max-score-label">{{ labels.maxScore }}</div>
      <div class="win-by-label">{{ labels.winBy }}</div>
      <div class="change-ends-label">{{ labels.changeEnds }}</div>
      <div class="mask-input-label">{{ labels.maskInput }}</div>
      <div class="lock-roc-label">{{ labels.lockRoc }}</div>
      <div class="battery-alarm-label">{{ labels.batteryAlarm }}</div>
      <div class="fun-time-id-label">{{ labels.funTimeId }}</div>
      
      <P_5_C_1 />
      <P_5_C_2 />
      <P_5_C_3 />
      <P_5_C_4 />
      <P_5_C_5 />
      <P_5_C_6 />
      <P_5_C_7 />
      <P_5_C_8 />
      <P_5_C_9 />
      <P_5_C_10 />
      <P_5_C_11 />
      <P_5_C_12 />
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, onMounted } from 'vue';
import { useViewportScaler } from '../U7_utils/Z_1';
import { usePopup } from '../U7_utils/Z_2';

import P_5_C_1 from '../U2_components/P_5/P_5_C_1/P_5_C_1.vue';
import P_5_C_2 from '../U2_components/P_5/P_5_C_2/P_5_C_2.vue';
import P_5_C_3 from '../U2_components/P_5/P_5_C_3/P_5_C_3.vue';
import P_5_C_4 from '../U2_components/P_5/P_5_C_4/P_5_C_4.vue';
import P_5_C_5 from '../U2_components/P_5/P_5_C_5/P_5_C_5.vue';
import P_5_C_6 from '../U2_components/P_5/P_5_C_6/P_5_C_6.vue';
import P_5_C_7 from '../U2_components/P_5/P_5_C_7/P_5_C_7.vue';
import P_5_C_8 from '../U2_components/P_5/P_5_C_8/P_5_C_8.vue';
import P_5_C_9 from '../U2_components/P_5/P_5_C_9/P_5_C_9.vue';
import P_5_C_10 from '../U2_components/P_5/P_5_C_10/P_5_C_10.vue';
import P_5_C_11 from '../U2_components/P_5/P_5_C_11/P_5_C_11.vue';
import P_5_C_12 from '../U2_components/P_5/P_5_C_12/P_5_C_12.vue';

const { pageStyle } = useViewportScaler(393, 852);

// logo 对象不再需要，已移除
// const logo = {
//   src: '/static/images/P_5_E_2.png',
// };

const labels = reactive({
  pageTitle: 'Setting',
  voice: 'Voice',
  maxScore: 'Max Score',
  winBy: 'Win By',
  changeEnds: 'Change Ends',
  maskInput: 'Mask Input',
  lockRoc: 'Lock ROC',
  batteryAlarm: 'Battery Alarm',
  funTimeId: 'Fun Time ID',
});

onMounted(() => {
  // onLoad event logic here
});
</script>

<style scoped>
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

.root-element {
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

.logo {
  left: 104.36px;
  top: 73.28px;
  width: 65px;
  height: 59px;
  position: absolute;
  /* 新增的背景图样式 */
  background-image: url('/static/images/P_5_E_2.png');
  background-size: contain;
  background-repeat: no-repeat;
  background-position: center;
}

.page-title {
  left: 165.5px;
  top: 86px;
  width: 110px;
  height: 39px;
  line-height: 39px;
  color: rgba(0, 0, 0, 1);
  font-size: 28px;
  text-align: left;
  font-family: 'PingFangSC-bold';
  position: absolute;
}

.voice-label {
  left: 46.5px;
  top: 176px;
  width: 100%;
  height: 25px;
  line-height: 25px;
  color: rgba(0, 0, 0, 1);
  font-size: 18px;
  text-align: left;
  font-family: 'PingFangSC-regular';
  position: absolute;
}

.max-score-label {
  left: 46.5px;
  top: 242px;
  width: 100%;
  height: 25px;
  line-height: 25px;
  color: rgba(0, 0, 0, 1);
  font-size: 18px;
  text-align: left;
  font-family: 'PingFangSC-regular';
  position: absolute;
}

.win-by-label {
  left: 46.5px;
  top: 306px;
  width: 100%;
  height: 25px;
  line-height: 25px;
  color: rgba(0, 0, 0, 1);
  font-size: 18px;
  text-align: left;
  font-family: 'PingFangSC-regular';
  position: absolute;
}

.change-ends-label {
  left: 46.5px;
  top: 370px;
  width: 100%;
  height: 25px;
  line-height: 25px;
  color: rgba(0, 0, 0, 1);
  font-size: 18px;
  text-align: left;
  font-family: 'PingFangSC-regular';
  position: absolute;
}

.mask-input-label {
  left: 46.5px;
  top: 434px;
  width: 100%;
  height: 25px;
  line-height: 25px;
  color: rgba(0, 0, 0, 1);
  font-size: 18px;
  text-align: left;
  font-family: 'PingFangSC-regular';
  position: absolute;
}

.lock-roc-label {
  left: 46.5px;
  top: 496px;
  width: 100%;
  height: 25px;
  line-height: 25px;
  color: rgba(0, 0, 0, 1);
  font-size: 18px;
  text-align: left;
  font-family: 'PingFangSC-regular';
  position: absolute;
}

.battery-alarm-label {
  left: 46.5px;
  top: 560px;
  width: 100%;
  height: 25px;
  line-height: 25px;
  color: rgba(0, 0, 0, 1);
  font-size: 18px;
  text-align: left;
  font-family: 'PingFangSC-regular';
  position: absolute;
}

.fun-time-id-label {
  left: 46.5px;
  top: 623px;
  width: 100%;
  height: 25px;
  line-height: 25px;
  color: rgba(0, 0, 0, 1);
  font-size: 18px;
  text-align: left;
  font-family: 'PingFangSC-regular';
  position: absolute;
}
</style>