// U2_components/P_5/C_3/P_5_C_3.vue (已修改)
<template>
  <div :style="ui.containerStyle">
    <span @click="decrease" :style="ui.buttonStyle">-</span>
    <span :style="ui.valueStyle">{{ state.currentValue }}</span>
    <span @click="increase" :style="ui.buttonStyle">+</span>
  </div>
</template>

<script setup lang="ts">
import { useControl } from './P_5_C_3_control';
import type { IProps, Emits } from './P_5_C_3_STATE';
import { useUi } from './P_5_C_3_UI';

const props = defineProps<IProps>();
const emit = defineEmits<Emits>();

const { state, increase, decrease } = useControl(props, emit);
const { ui } = useUi();
</script>