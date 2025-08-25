<template>
  <div :style="styles.wrapper">
    <button
      :style="styles.button"
      @click="handleClick"
      :disabled="isLoading"
      :class="{ 'is-loading': isLoading }"
    >
    </button>
  </div>
</template>

<script setup lang="ts">
import { useControl } from './P_4_C_3_control';
import type { Emits as P4C3Emits } from './P_4_C_3_STATE';
import * as styles from './P_4_C_3_UI';

/**
 * 关键：使用“类型版 defineEmits”，避免把运行时变量传给 defineEmits，
 * 从根上杜绝 emit2 不是函数的运行时问题。
 */
const emit = defineEmits<P4C3Emits>();

const { isLoading, handleClick } = useControl(emit);
</script>

<style scoped>
button:disabled {
  cursor: not-allowed;
  opacity: 0.7;
}

.is-loading {
  animation: spin 1s linear infinite;
}

@keyframes spin {
  from { transform: rotate(0deg); }
  to   { transform: rotate(-360deg); }
}
</style>
