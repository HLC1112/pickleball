// U1_pages/P_8.vue
<template>
  <div class="page-container">
    <div class="content-wrapper" :style="pageStyle">
      <div class="title">{{ content.title }}</div>
      <img :src="content.warningIconSrc" class="warning-icon" />
      <div class="delete-title">{{ content.deleteTitle }}</div>
      <div class="confirm-text">{{ content.confirmText }}</div>
      
      <P_8_C_1 />
      <P_8_C_2 />
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive } from 'vue';
import { useViewportScaler } from '../U7_utils/Z_1';
import { usePopup } from '../U7_utils/Z_2';
import P_8_C_1 from '../U2_components/P_8/P_8_C_1/P_8_C_1.vue';
import P_8_C_2 from '../U2_components/P_8/P_8_C_2/P_8_C_2.vue';

const { pageStyle } = useViewportScaler(394, 852);

const content = reactive({
  title: 'Warning',
  warningIconSrc: '/static/images/P_8_E_2.png',
  deleteTitle: 'Delete Account',
  confirmText: 'Are you sure you want to delete the account? All your data will be permanently lost.',
});

</script>

<style scoped>
.page-container {
  width: 100vw;
  height: 100vh;
  background-color: white;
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

.title {
  position: absolute;
  left: 144px;
  top: 64px;
  width: 105px;
  height: 22px;
  line-height: 22px;
  color: rgba(181, 181, 181, 1);
  font-size: 20px;
  text-align: center;
  font-family: 'PingFangSC-bold';
}

.warning-icon {
  position: absolute;
  left: 146.5px;
  top: 133px;
  width: 100px;
  height: 100px;
}

.delete-title {
  position: absolute;
  left: 125px;
  top: 254px;
  width: 144px;
  height: 28px;
  line-height: 28px;
  color: rgba(0, 0, 0, 1);
  font-size: 20px;
  text-align: left;
  font-family: 'PingFangSC-bold';
}

.confirm-text {
  position: absolute;
  left: 31px;
  top: 308px;
  width: 331px;
  height: 66px;
  line-height: 22px;
  color: rgba(181, 181, 181, 1);
  font-size: 15px;
  text-align: center;
  font-family: 'PingFangSC-regular';
}
</style>