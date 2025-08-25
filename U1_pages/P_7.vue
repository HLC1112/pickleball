// U1_pages/P_7.vue
<template>
  <div class="page-container">
    <div class="content-wrapper" :style="pageStyle">
      <div class="background"></div>
      <div class="text-description">
        This feature is only available for ROCS devices purchased from our official online store. If you have an order ID, please enter it below.
      </div>
      <div class="order-id-label">Order ID</div>
      
      <P_7_C_1 v-model="orderId" />
      <P_7_C_2 :order-id="orderId" />
      <P_7_C_3 />
      <P_7_C_4 />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useViewportScaler } from '../U7_utils/Z_1';
import { usePopup } from '../U7_utils/Z_2';
import P_7_C_1 from '../U2_components/P_7/P_7_C_1/P_7_C_1.vue';
import P_7_C_2 from '../U2_components/P_7/P_7_C_2/P_7_C_2.vue';
import P_7_C_3 from '../U2_components/P_7/P_7_C_3/P_7_C_3.vue';
import P_7_C_4 from '../U2_components/P_7/P_7_C_4/P_7_C_4.vue';

const { pageStyle } = useViewportScaler(393, 852);
const orderId = ref('');

</script>

<style scoped>
.page-container {
  width: 100vw;
  height: 100vh;
  background: linear-gradient(180deg, rgba(255, 173, 76, 1) 4%, rgba(108, 108, 108, 0.9) 99%);
  display: flex;
  justify-content: center;
  align-items: center;
}

.content-wrapper {
  position: relative;
  width: 394px;
  height: 852px;
  overflow: hidden;
}

.background {
  width: 393px;
  height: 852px;
  line-height: 20px;
  background: linear-gradient(180deg, rgba(255, 173, 76, 1) 4%, rgba(108, 108, 108, 0.9) 99%);
  color: rgba(16, 16, 16, 1);
  font-size: 14px;
  text-align: center;
  font-family: 'PingFangSC-regular';
  position: absolute;
}

.text-description {
  left: 15px;
  top: 247px;
  width: 363px;
  height: 97px;
  line-height: 22px;
  color: rgba(255, 255, 255, 1);
  font-size: 15px;
  text-align: justify;
  font-family: 'PingFangSC-regular';
  position: absolute;
}

.order-id-label {
  left: 15px;
  top: 365px;
  width: 363px;
  height: 22px;
  line-height: 22px;
  color: rgba(255, 255, 255, 1);
  font-size: 15px;
  text-align: left;
  font-family: 'PingFangSC-regular';
  position: absolute;
}
</style>