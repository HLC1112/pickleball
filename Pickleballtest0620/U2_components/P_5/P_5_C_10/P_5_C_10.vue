// U2_components/P_5/P_5_C_10/P_5_C_10.vue
<template>
  <div
    :style="ui.buttonStyle"
    @click="handleClick"
  >
    Sign out
  </div>
</template>

<script setup lang="ts">
import { defineEmits } from 'vue';
import { useControl } from './P_5_C_10_control';
import { useUi } from './P_5_C_10_UI';

const emit = defineEmits(['user_logout']);

const { state, handleClick } = useControl({}, emit);
const { ui } = useUi(state);
</script>