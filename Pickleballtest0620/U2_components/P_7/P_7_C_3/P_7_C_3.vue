// U2_components/P_7/P_7_C_3/P_7_C_3.vue
<template>
  <button
    :style="ui.buttonStyle"
    @click="handleClick"
  >
    Skip This Time
  </button>
</template>

<script setup lang="ts">
import { useControl } from './P_7_C_3_control';
import { useUi } from './P_7_C_3_UI';

const { handleClick } = useControl();
const { ui } = useUi();
</script>