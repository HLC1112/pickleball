<template>
  <label :for="inputId" :style="ui.containerStyle">
    <input
      type="checkbox"
      :id="inputId"
      v-model="model"  
      :disabled="isDisabled"
      @change="handleChange"
      class="hidden-checkbox"
    />
    <span :style="ui.customCheckboxStyle"></span>
    
    <div id="P_2_E_14" :style="ui.labelStyle">
      Remember account and password
    </div>
  </label>
</template>

<script setup lang="ts">
import { useControl } from './P_2_C_8_control';
import { useComponentState } from './P_2_C_8_STATE';
import { checkboxProps, checkboxEmits } from './P_2_C_8_U9_DOMAIN';
import { useUi } from './P_2_C_8_UI';

const props = defineProps(checkboxProps);
const emit = defineEmits(checkboxEmits);

const { model, isDisabled, inputId } = useComponentState(props, emit);
const { handleChange } = useControl(emit);
const { ui } = useUi(props);
</script>

<style scoped>
.hidden-checkbox {
  position: absolute;
  opacity: 0;
  width: 0;
  height: 0;
}
</style>