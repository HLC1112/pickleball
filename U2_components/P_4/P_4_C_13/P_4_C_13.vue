<template>
  <div :style="styles.wrapper">
    <div :style="styles.text">
      {{ playerName }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { useControl } from './P_4_C_13_control';
import * as styles from './P_4_C_13_UI';

const { playerName } = useControl();
</script>

<style scoped>
</style>