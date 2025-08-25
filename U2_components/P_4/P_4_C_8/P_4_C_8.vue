<template>
  <div :style="styles.wrapper">
    <div :style="styles.icon" alt="电量图标"></div>
    <div :style="styles.text">{{ batteryText }}</div>
    <div :style="styles.progressBarBg">
      <div :style="[styles.progressBar, progressStyle]"></div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useControl } from './P_4_C_8_control';
import * as styles from './P_4_C_8_UI';

// [已修改] 从 control 获取所有计算好的数据和样式
const { progressStyle, batteryText } = useControl();
</script>

<style scoped>
</style>