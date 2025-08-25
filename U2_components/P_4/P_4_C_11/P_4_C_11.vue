// ===================================================================
// FILE: src/U2_components/P_4/P_4_C_11/P_4_C_11.vue
// ===================================================================
<template>
  <!-- v-if 控制整个组件的显示/隐藏 -->
  <div v-if="isVisible" :style="styles.wrapper">
    <!-- 第1颗球，只要组件可见就显示 -->
    <div :style="styles.ball1"></div>
    <!-- 第2颗球，仅在 ballCount 为 2 时显示 -->
    <div v-if="ballCount === 2" :style="styles.ball2"></div>
  </div>
</template>

<script setup lang="ts">
import { useControl } from './P_4_C_11_control';
import * as styles from './P_4_C_11_UI';

const { isVisible, ballCount } = useControl();
</script>

<style scoped>
/* 可选：为球的出现和消失添加过渡效果 */
.v-enter-active,
.v-leave-active {
  transition: opacity 0.3s ease;
}
.v-enter-from,
.v-leave-to {
  opacity: 0;
}
</style>