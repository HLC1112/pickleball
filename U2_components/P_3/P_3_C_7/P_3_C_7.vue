<!-- FILE: src/U2_components/P_3/P_3_C_7/P_3_C_7.vue -->
<template>
  <button
    :style="styles"
    @click="handleClick"
    :disabled="isSaving"
  >
    {{ isSaving ? 'SAVING...' : "LET'S ROC!" }}
  </button>
</template>

<script setup lang="ts">
// 1. 从 control 文件导入逻辑
import { useP3C7Control } from './P_3_C_7_control';
// 2. 从 UI 文件导入样式
import { styles } from './P_3_C_7_UI';

// 3. 从 control 文件获取所有响应式数据和方法
const { isSaving, handleClick } = useP3C7Control();
</script>

<style scoped>
button:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}
</style>
