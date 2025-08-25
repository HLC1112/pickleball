// U2_components/P_6/P_6_C_4/P_6_C_4.vue
<template>
  <button
    :style="ui.buttonStyle"
    @click="handleClick"
    :disabled="isDisabled"
  >
    Connect ROCs
  </button>
</template>

<script setup lang="ts">
import { defineProps, defineEmits } from 'vue';
import { useControl } from './P_6_C_4_control';
import { IProps } from './P_6_C_4_STATE';
import { useUi } from './P_6_C_4_UI';

const props = defineProps<IProps>();
const emit = defineEmits(['connect_bluetooth_device']);

const { state, handleClick, isDisabled } = useControl(props, emit);
const { ui } = useUi(state, { isDisabled });

</script>