<template>
  <div :style="styles.wrapper">
    <div :style="styles.text">
      {{ score }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { useControl } from './P_4_C_17_control';
import * as styles from './P_4_C_17_UI';

// 使用一个变量接收 useControl 返回的响应式数据
const { score } = useControl();
</script>

<style scoped>
</style>