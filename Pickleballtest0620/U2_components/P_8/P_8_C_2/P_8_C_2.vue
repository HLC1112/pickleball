// U2_components/P_8/P_8_C_2/P_8_C_2.vue
<template>
  <button
    :style="ui.buttonStyle"
    @click="handleClick"
  >
    Cancel
  </button>
</template>

<script setup lang="ts">
import { defineEmits } from 'vue';
import { useControl } from './P_8_C_2_control';
import { useUi } from './P_8_C_2_UI';

const emit = defineEmits(['onClick']);
const { handleClick } = useControl(emit);
const { ui } = useUi();
</script>