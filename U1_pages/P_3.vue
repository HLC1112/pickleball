<!-- =============================================================================
     U1_pages/P_3.vue
============================================================================= -->
<template>
  <div class="page-container">
    <div class="content-wrapper" :style="pageStyle">
      <div class="P_3_E_1">Automatic ROC Connection</div>
      <div class="P_3_E_13">Step 1</div>
      <div class="P_3_E_14">Please ensure that Bluetooth on your phone is turned on.</div>
      <div class="P_3_E_15"></div>

      <!-- 子组件 -->
      <P_3_C_1 />
      <P_3_C_2 />
      <P_3_C_3 />
      <P_3_C_4 />
      <P_3_C_5 />
      <P_3_C_6 />
      <P_3_C_7 />
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue';
import { useViewportScaler } from '../U7_utils/Z_1';

import P_3_C_1 from '../U2_components/P_3/P_3_C_1/P_3_C_1.vue';
import P_3_C_2 from '../U2_components/P_3/P_3_C_2/P_3_C_2.vue';
import P_3_C_3 from '../U2_components/P_3/P_3_C_3/P_3_C_3.vue';
import P_3_C_4 from '../U2_components/P_3/P_3_C_4/P_3_C_4.vue';
import P_3_C_5 from '../U2_components/P_3/P_3_C_5/P_3_C_5.vue';
import P_3_C_6 from '../U2_components/P_3/P_3_C_6/P_3_C_6.vue';
import P_3_C_7 from '../U2_components/P_3/P_3_C_7/P_3_C_7.vue';

import { eventBus } from '@/U15_event_bus/event_bus';

const { pageStyle } = useViewportScaler(394, 852);

onMounted(() => {
    eventBus.emit('CMD:FETCH_COLOR_CONFIG');
});
</script>

<style scoped lang="postcss">
/* 纯 ASCII 注释，防止出现隐藏字符 */

.page-container {
  width: 100vw;
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #ffffff;
}

.content-wrapper {
  position: relative;
  width: 394px;
  height: 852px;
  overflow: hidden;
  background-color: #ffffff;
}

.P_3_E_1 {
  position: absolute;
  left: 59.5px;
  top: 63px;
  width: 264px;
  height: 22px;
  line-height: 22px;
  font-size: 20px;
  font-family: PingFangSC-bold;
  color: #000;
  text-align: left;
  z-index: 1;
}

.P_3_E_13 {
  position: absolute;
  left: 27px;
  top: 400px;
  width: 53px;
  height: 22px;
  line-height: 22px;
  font-size: 15px;
  font-family: PingFangSC-bold;
  color: #000;
  text-align: left;
  z-index: 1;
}

.P_3_E_14 {
  position: absolute;
  left: 27px;
  top: 430px;
  width: 80%;
  height: 44px;
  line-height: 22px;
  font-size: 15px;
  font-family: PingFangSC-regular;
  color: #000;
  text-align: left;
  z-index: 1;
}

.P_3_E_15 {
  position: absolute;
  left: 30%;
  top: 530px;
  width: 200px;
  height: 200px;
  background: url('/static/images/P_3_E_15.png') center / contain no-repeat;
  z-index: 1;
}
</style>
