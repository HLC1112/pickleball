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
import { propsDef, emits } from './P_4_C_8_STATE';
import * as styles from './P_4_C_8_UI';

const props = defineProps(propsDef);
const emit = defineEmits(emits);

const { progressStyle, batteryText } = useControl(props, emit);

</script>

<style scoped>
</style>