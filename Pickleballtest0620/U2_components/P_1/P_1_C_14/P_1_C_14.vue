<template>
  <a
    :style="linkStyle"
    @click="handleClick"
    class="text-button"
  >
    Forget password
  </a>
</template>

<script setup lang="ts">
import { useLinkControl } from './P_1_C_14_button_control';
import { useLinkStyle } from './P_1_C_14_button_UI';

const emit = defineEmits(['forgot-password']);

const { handleClick } = useLinkControl(emit);
const { linkStyle } = useLinkStyle();
</script>

<style scoped>
.text-button {
  cursor: pointer;
  text-decoration: underline;
}
</style>