<template>
  <div :style="styles.wrapper">
    <div :style="styles.text">
      {{ teamName }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { useControl } from './P_4_C_9_control';
import * as styles from './P_4_C_9_UI';

const { teamName } = useControl();
</script>