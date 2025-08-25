// U2_components/P_6/P_6_C_5/P_6_C_5.vue
<template>
  <button
    :style="ui.buttonStyle"
    @click="handleClick"
  >
    OK
  </button>
</template>

<script setup lang="ts">
import { defineEmits } from 'vue';
import { useControl } from './P_6_C_5_control';
import { useUi } from './P_6_C_5_UI';

const emit = defineEmits(['save_bluetooth_data']);
const { handleClick } = useControl({}, emit);
const { ui } = useUi();

</script>