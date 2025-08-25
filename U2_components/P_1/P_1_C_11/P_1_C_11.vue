<template>
  <div
    :style="checkboxStyle"
    @click="handleChange"
    class="checkbox-container"
    :class="{ 'is-checked': model }"
  >
    <span v-if="model" class="checkbox-checkmark">&#10003;</span>
  </div>
</template>

<script setup lang="ts">
import { useCheckboxState } from './P_1_C_11_button_STATE';
import { useCheckboxControl } from './P_1_C_11_button_control';
import { useCheckboxStyle } from './P_1_C_11_button_UI';

const { model } = useCheckboxState();
const { handleChange } = useCheckboxControl(model);
const { checkboxStyle } = useCheckboxStyle();

</script>

<style scoped>
.checkbox-container {
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
  box-sizing: border-box;
}
.is-checked {
  background-color: rgba(55,127,127,1) !important;
}
.checkbox-checkmark {
  color: white;
  font-weight: bold;
}
</style>