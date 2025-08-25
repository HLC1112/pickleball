// U2_components/P_5/P_5_C_9/P_5_C_9.vue
<template>
  <button
    :style="ui.buttonStyle"
    @click="handleClick"
    :disabled="state.isSaving"
  >
    OK
  </button>
</template>

<script setup lang="ts">
import { defineEmits } from 'vue';
import { useControl } from './P_5_C_9_control';
import { useUi } from './P_5_C_9_UI';

const emit = defineEmits(['save_user_settings']);
const { state, handleClick } = useControl({}, emit);
const { ui } = useUi(state);

</script>