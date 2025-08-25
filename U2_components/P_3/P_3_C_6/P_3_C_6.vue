<!-- FILE: src/U2_components/P_3/P_3_C_6/P_3_C_6.vue -->
<template>
  <div v-if="isSearching" :style="styles" class="searching-indicator">
    Searching for Devices...
  </div>
</template>

<script setup lang="ts">
// 1. 从 control 文件导入逻辑
import { useP3C6Control } from './P_3_C_6_control';
// 2. 从 UI 文件导入样式
import { styles } from './P_3_C_6_UI';

// 3. 从 control 文件获取所有响应式数据
const { isSearching } = useP3C6Control();
</script>

<style scoped>
.searching-indicator {
  /* 可以添加一些基础样式以确保文本可见性 */
  color: #333;
  font-size: 14px;
  text-align: center;
}
</style>
