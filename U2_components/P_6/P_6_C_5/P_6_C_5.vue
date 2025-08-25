<!-- FILE: src/U2_components/P_6/P_6_C_5/P_6_C_5.vue -->
<template>
  <button :style="ui.buttonStyle" @click="handleClick">
    OK
  </button>
</template>

<script setup lang="ts">
// 1. 从 control 文件导入逻辑
import { useP6C5Control } from './P_6_C_5_control';
// 2. 从 UI 文件导入样式
import { useUi } from './P_6_C_5_UI';

// 3. 从 control 文件获取事件处理器
const { handleClick } = useP6C5Control();

// 4. UI hooks
const { ui } = useUi();
</script>
