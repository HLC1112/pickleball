// U2_components/P_3/P_3_C_1/P_3_C_1.vue
<template>
  <div
    id="P_3_E_2"
    class="image-button"
    :style="styles"
    @click="handleClick"
  >
  </div>
</template>

<script setup lang="ts">
import { useButtonControl } from './P_3_C_1_control';
import { styles } from './P_3_C_1_UI';

const { handleClick } = useButtonControl();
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