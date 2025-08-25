// U2_components/P_7/P_7_C_4/P_7_C_4.vue
<template>
  <button
    :style="ui.buttonStyle"
    @click="handleClick"
  >
    Skip Permanently
  </button>
</template>

<script setup lang="ts">
import { useControl } from './P_7_C_4_control';
import { useUi } from './P_7_C_4_UI';

const { handleClick } = useControl();
const { ui } = useUi();
</script>