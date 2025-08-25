<template>
  <div :style="styles.wrapper">
    <div :style="styles.text">
      {{ playerName }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { propsDef } from './P_4_C_7_STATE';
import * as styles from './P_4_C_7_UI';

const props = defineProps(propsDef);
</script>

<style scoped>
</style>