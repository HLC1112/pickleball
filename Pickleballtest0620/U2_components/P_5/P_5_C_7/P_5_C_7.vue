// U2_components/P_5/P_5_C_7/P_5_C_7.vue
<template>
  <div :style="ui.containerStyle">
    <span
      @click="decrease"
      :style="ui.buttonStyle"
    >
      -
    </span>
    <span :style="ui.valueStyle">
      {{ state.displayValue }} </span>
    <span
      @click="increase"
      :style="ui.buttonStyle"
    >
      +
    </span>
  </div>
</template>

<script setup lang="ts">
import { defineProps, defineEmits } from 'vue';
import { useControl } from './P_5_C_7_control';
import { IProps } from './P_5_C_7_STATE';
import { useUi } from './P_5_C_7_UI';

const props = defineProps<IProps>();
const emit = defineEmits(['update:currentValue', 'get_battery_threshold']);

const { state, increase, decrease } = useControl(props, emit);
const { ui } = useUi();
</script>