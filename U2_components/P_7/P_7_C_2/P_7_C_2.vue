// U2_components/P_7/P_7_C_2/P_7_C_2.vue
<template>
  <button
    :style="ui.buttonStyle"
    @click="handleClick"
    :disabled="isDisabled"
  >
    Submit
  </button>
</template>

<script setup lang="ts">
import { defineProps, defineEmits } from 'vue';
import { useControl } from './P_7_C_2_control';
import { IProps } from './P_7_C_2_STATE';
import { useUi } from './P_7_C_2_UI';

const props = defineProps<IProps>();
const emit = defineEmits(['submit_order_id']);

const { state, isDisabled, handleClick } = useControl(props, emit);
const { ui } = useUi( { isDisabled });
</script>