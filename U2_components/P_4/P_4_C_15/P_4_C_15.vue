<template>
  <div :style="styles.wrapper">
    <div :style="styles.icon" alt="红方电量图标"></div>
    <div :style="styles.text">{{ batteryText }}</div>
    <div :style="styles.progressBarBg">
      <div :style="[styles.progressBar, progressStyle]"></div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useControl } from './P_4_C_15_control';
import * as styles from './P_4_C_15_UI';

const { progressStyle, batteryText } = useControl();
</script>

<style scoped>
</style>