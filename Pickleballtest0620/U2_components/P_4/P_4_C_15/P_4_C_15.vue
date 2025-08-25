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
// 'computed' 不再需要，可以移除
import { useControl } from './P_4_C_15_control';
import { propsDef, emits } from './P_4_C_15_STATE';
import * as styles from './P_4_C_15_UI';

const props = defineProps(propsDef);
const emit = defineEmits(emits);

// 不再需要 batteryIconSrc，因为它已在 UI 层处理
const { progressStyle, batteryText } = useControl(props, emit);

// 动态计算样式的逻辑已移除
</script>

<style scoped>
</style>