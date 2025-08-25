<template>
  <button
    class="uni-button-reset"
    :style="buttonStyle"
    :loading="isLoading" 
    @tap="handleClick"
  >
    Log in
  </button>
</template>

<script setup lang="ts">
import { useButtonState } from './P_1_C_12_button_STATE';
import { useButtonControl } from './P_1_C_12_button_control';
import { useButtonStyle } from './P_1_C_12_button_UI';

const props = defineProps<{
  account: string;
  password: string;
}>();

const emit = defineEmits(['login-success', 'login-error']);

const { isLoading, state } = useButtonState(props);
const { handleClick } = useButtonControl(state, emit, isLoading);
const { buttonStyle } = useButtonStyle();
</script>

<style scoped>
.uni-button-reset {
  padding: 0;
  margin: 0;
  border: none;
  background-color: transparent;
}
.uni-button-reset::after {
  border: none;
}
</style>