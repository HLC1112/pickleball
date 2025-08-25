<template>
  <div :style="styles.wrapper">
    <div :style="styles.text">
      {{ score }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { useControl } from './P_4_C_17_control';
import { propsDef, emits } from './P_4_C_17_STATE';
import * as styles from './P_4_C_17_UI';

const props = defineProps(propsDef);
const emit = defineEmits(emits);

useControl(props, emit);
</script>

<style scoped>
</style>