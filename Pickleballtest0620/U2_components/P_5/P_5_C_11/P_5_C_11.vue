// U2_components/P_5/P_5_C_11/P_5_C_11.vue
<template>
  <button
    :style="ui.buttonStyle"
    @click="handleClick"
  ></button>
</template>

<script setup lang="ts">
import { defineEmits } from 'vue';
import { useControl } from './P_5_C_11_control';
import { useUi } from './P_5_C_11_UI';

const emit = defineEmits(['onClick']);

const { handleClick } = useControl({}, emit);
const { ui } = useUi();
</script>