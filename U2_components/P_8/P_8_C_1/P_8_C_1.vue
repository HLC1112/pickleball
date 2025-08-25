// U2_components/P_8/P_8_C_1/P_8_C_1.vue
<template>
  <button
    :style="ui.buttonStyle"
    @click="handleClick"
    :disabled="state.isDeleting"
  >
    Delete account
  </button>
</template>

<script setup lang="ts">
import { defineEmits } from 'vue';
import { useControl } from './P_8_C_1_control';
import { useUi } from './P_8_C_1_UI';

const emit = defineEmits(['delete_user_account']);
const { state, handleClick } = useControl({}, emit);
const { ui } = useUi(state);
</script>