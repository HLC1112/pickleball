<template>
  <div :style="styles.wrapper">
    <div id="P_4_E_17" :style="styles.image1"></div>
    <div id="P_4_E_16" :style="styles.image2"></div>
  </div>
</template>

<script setup lang="ts">
import { useControl } from './P_4_C_12_control';
import { propsDef, emits } from './P_4_C_12_STATE';
import * as styles from './P_4_C_12_UI';

const props = defineProps(propsDef);
const emit = defineEmits(emits);

useControl(props, emit);
</script>

<style scoped>
</style>

//      v-if="hasBall"
      v-else