<template>
  <div :style="styles.wrapper">
    <button :style="styles.button" @click="handleClick"></button>
  </div>
</template>

<script setup lang="ts">
import { useControl } from './P_4_C_20_control';
import { propsDef, emits } from './P_4_C_20_STATE';
import * as styles from './P_4_C_20_UI';

const props = defineProps(propsDef);
const emit = defineEmits(emits);

const { handleClick } = useControl(props, emit);
</script>

<style scoped>
</style>