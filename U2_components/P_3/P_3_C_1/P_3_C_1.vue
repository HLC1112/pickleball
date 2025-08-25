<template>
  <div @click="handleClick" :style="styles" class="image-button"></div>
</template>

<script setup lang="ts">
// import { bleDispatcher, BLEBehavior } from '../../../U10_service/ble-dispatcher'; // 【修改】
import { styles } from './P_3_C_1_UI';

// const handleClick = () => {
//   // 【修改】派遣“关闭页面”行为
//   bleDispatcher.dispatch(BLEBehavior.PAGE_3_CLOSE);
// };

//  从 control 文件导入逻辑
import { useP3C1Control } from './P_3_C_1_control';
const { handleClick } = useP3C1Control();
</script>

<style scoped>
.image-button {
  cursor: pointer;
  background-image: url('/static/images/P_3_E_2.png');
  background-size: cover;
  background-repeat: no-repeat;
  background-position: center;
}
</style>