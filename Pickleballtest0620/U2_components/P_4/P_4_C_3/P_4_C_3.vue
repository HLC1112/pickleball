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
import { propsDef, emits } from './P_4_C_3_STATE';
import * as styles from './P_4_C_3_UI';

const props = defineProps(propsDef);
const emit = defineEmits(emits);

const { isLoading, handleClick } = useControl(props, emit);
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
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(-360deg);
  }
}
</style>