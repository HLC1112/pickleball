// U2_components/P_5/P_5_C_12/P_5_C_12.vue
<template>
  <button
    :style="ui.buttonStyle"
    @click="handleClick"
    aria-label="Information"
  ></button>
</template>

<script setup lang="ts">
import { defineEmits } from 'vue';
import { useControl } from './P_5_C_12_control';
import { useUi } from './P_5_C_12_UI';

const emit = defineEmits(['onClick']);

const { handleClick } = useControl({}, emit);
const { ui } = useUi();
</script>