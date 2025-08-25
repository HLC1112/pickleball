<!-- U2_components/P_5/C_2/P_5_C_2.vue (修复：使用 displayValue，一致化“哑组件”模式) -->
<template>
  <div :style="ui.containerStyle">
    <span @click="decrease" :style="ui.buttonStyle">-</span>
    <span :style="ui.valueStyle">{{ displayValue }}</span>
    <span @click="increase" :style="ui.buttonStyle">+</span>
  </div>
</template>

<script setup lang="ts">
import { useControl } from './P_5_C_2_control';
import type { IProps, Emits } from './P_5_C_2_STATE';
import { useUi } from './P_5_C_2_UI';

const props = defineProps<IProps>();
const emit = defineEmits<Emits>();

const { displayValue, increase, decrease } = useControl(props, emit);
const { ui } = useUi();
</script>
