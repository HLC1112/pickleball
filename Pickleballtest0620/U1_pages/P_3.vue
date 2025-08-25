// U1_pages/P_3.vue
<template>
  <div class="page-container">
    <div class="content-wrapper" :style="pageStyle">
      <div class="P_3_E_1">Automatic ROC Connection</div>
      <div class="P_3_E_13">Step 1</div>
      <div class="P_3_E_14">Please ensure that Bluetooth on your phone is turned on.</div>
      <div class="P_3_E_15"></div>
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
import { usePopup } from '../U7_utils/Z_2';
import P_3_C_1 from '../U2_components/P_3/P_3_C_1/P_3_C_1.vue';
import P_3_C_2 from '../U2_components/P_3/P_3_C_2/P_3_C_2.vue';
import P_3_C_3 from '../U2_components/P_3/P_3_C_3/P_3_C_3.vue';
import P_3_C_4 from '../U2_components/P_3/P_3_C_4/P_3_C_4.vue';
import P_3_C_5 from '../U2_components/P_3/P_3_C_5/P_3_C_5.vue';
import P_3_C_6 from '../U2_components/P_3/P_3_C_6/P_3_C_6.vue';
import P_3_C_7 from '../U2_components/P_3/P_3_C_7/P_3_C_7.vue';

import { 
  requestAndroidPermissions,
  openBluetoothAdapter,
  getBluetoothAdapterState,
  startBluetoothDiscovery
} from '../U4_stores/Y_3';

const { pageStyle } = useViewportScaler(394, 852);

onMounted(async () => {
  try {
    await requestAndroidPermissions();
    await openBluetoothAdapter(console.log);
    const adapterState = await getBluetoothAdapterState(console.log);
    if (adapterState.available) {
      const res = await startBluetoothDiscovery(console.log);
      console.log('Bluetooth discovery started successfully:', res);
    } else {
      console.warn('Bluetooth adapter is not available.');
    }
  } catch (err) {
    console.error('Failed to initialize Bluetooth:', err);
  }
});
</script>

<style scoped>
.page-container {
  width: 100vw;
  height: 100vh;
  display: flex;
  background-color: #FFFFFF;
  justify-content: center;
  align-items: center;
}

.content-wrapper {
  position: relative;
  width: 394px;
  height: 852px;
  overflow: hidden;
  background-color: #FFFFFF;
}

.P_3_E_1 {
  position: absolute;
  left: 59.5px;
  top: 63px;
  width: 264px;
  height: 22px;
  line-height: 22px;
  color: rgba(0,0,0,1);
  font-size: 20px;
  text-align: left;
  font-family: PingFangSC-bold;
  z-index: 1;
}

.P_3_E_13 {
  position: absolute;
  left: 27px;
  top: 400px;
  width: 53px;
  height: 22px;
  line-height: 22px;
  color: rgba(0,0,0,1);
  font-size: 15px;
  text-align: left;
  font-family: PingFangSC-bold;
  z-index: 1;
}

.P_3_E_14 {
  position: absolute;
  left: 27px;
  top: 430px;
  width: 80%;
  height: 44px;
  line-height: 22px;
  color: rgba(0,0,0,1);
  font-size: 15px;
  text-align: left;
  font-family: PingFangSC-regular;
  z-index: 1;
}

.P_3_E_15 {
  position: absolute;
  left: 30%;
  top: 530px;
  width: 200px;
  height: 200px;
  z-index: 1;
  background-image: url('/static/images/P_3_E_15.png');
  background-size: contain;
  background-repeat: no-repeat;
  background-position: center;
}
</style>