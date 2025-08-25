<template>
  <div :style="styles.wrapper">
    <div id="P_4_E_14" :style="styles.image1"></div>
    <div id="P_4_E_15" :style="styles.image2"></div>
  </div>
</template>

<script setup lang="ts">
import { useControl } from './P_4_C_11_control';
import { propsDef, emits } from './P_4_C_11_STATE';
import * as styles from './P_4_C_11_UI';

const props = defineProps(propsDef);
const emit = defineEmits(emits);

useControl(props, emit);
</script>

<style scoped>
</style>


//      v-if="hasBall"

      v-else