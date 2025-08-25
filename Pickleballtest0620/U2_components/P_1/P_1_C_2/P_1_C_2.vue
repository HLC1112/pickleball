<template>
  <button
    class="uni-button-reset"
    :style="buttonStyle"
    :loading="isLoading" 
    @tap="handleClick"
  >
    My Profile 
  </button>
</template>

<script setup lang="ts">
import { useButtonState } from './P_1_C_2_button_STATE';
import { useButtonControl } from './P_1_C_2_button_control';
import { useButtonStyle } from './P_1_C_2_button_UI';

const { props, isLoading } = useButtonState();
const { icon } = props;

const emit = defineEmits(['show-login-popup', 'show-url-popup']);

const { handleClick } = useButtonControl(props, emit);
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