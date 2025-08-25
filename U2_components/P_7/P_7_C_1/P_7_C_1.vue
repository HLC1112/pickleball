// U2_components/P_7/P_7_C_1/P_7_C_1.vue
<template>
  <div :style="ui.containerStyle">
    <input
      :value="modelValue"
      @input="onInput"
      :placeholder="ui.placeholder"
      :style="ui.inputStyle"
    />
  </div>
</template>

<script setup lang="ts">
import { defineProps, defineEmits } from 'vue';
import { useControl } from './P_7_C_1_control';
import { IProps } from './P_7_C_1_STATE';
import { useUi } from './P_7_C_1_UI';

const props = defineProps<IProps>();
const emit = defineEmits(['update:modelValue']);

const { onInput } = useControl(props, emit);
const { ui } = useUi();
</script>