<template>
  <div :style="styles.wrapper">
    <div :style="styles.text">
      {{ teamName }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { propsDef } from './P_4_C_16_STATE';
import * as styles from './P_4_C_16_UI';

const props = defineProps(propsDef);
</script>

<style scoped>
</style>