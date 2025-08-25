<template>
  <button
    class="uni-button-reset"
    :style="buttonStyle"
    :loading="isLoading"
    @tap="handleClick"
  >
    {{ label }}
  </button>
</template>

<script setup lang="ts">
import { useButtonState } from './P_1_C_6_button_STATE';
import { useButtonControl } from './P_1_C_6_button_control';
import { useButtonStyle } from './P_1_C_6_button_UI';

const { props, isLoading } = useButtonState();
const { label } = props;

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