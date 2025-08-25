<template>
  <div :style="styles.wrapper">
    <div id="P_4_E_25" :style="styles.image1"></div>
    <div id="P_4_E_26" :style="styles.image2"></div>
  </div>
</template>

<script setup lang="ts">
import { useControl } from './P_4_C_18_control';
import { propsDef, emits } from './P_4_C_18_STATE';
import * as styles from './P_4_C_18_UI';

const props = defineProps(propsDef);
const emit = defineEmits(emits);

useControl(props, emit);
</script>

<style scoped>
</style>