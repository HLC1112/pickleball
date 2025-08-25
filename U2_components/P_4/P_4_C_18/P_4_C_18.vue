// FILE: src/U2_components/P_4/P_4_C_18/P_4_C_18.vue
// -------------------------------------------------------------------
<template>
  <div v-if="isVisible" :style="styles.wrapper">
    <div :style="styles.ball1"></div>
    <div v-if="ballCount === 2" :style="styles.ball2"></div>
  </div>
</template>

<script setup lang="ts">
import { useControl } from './P_4_C_18_control';
import * as styles from './P_4_C_18_UI';

const { isVisible, ballCount } = useControl();
</script>

<style scoped>
.v-enter-active,
.v-leave-active {
  transition: opacity 0.3s ease;
}
.v-enter-from,
.v-leave-to {
  opacity: 0;
}
</style>