// U2_components/P_5/P_5_C_3/P_5_C_3.vue
<template>
  <div :style="ui.containerStyle">
    <span
      v-repeat-click="decrease"
      :style="ui.buttonStyle"
    >
      -
    </span>
    <span :style="ui.valueStyle">
      {{ state.currentValue }}
    </span>
    <span
      v-repeat-click="increase"
      :style="ui.buttonStyle"
    >
      +
    </span>
  </div>
</template>

<script setup lang="ts">
import { defineProps, defineEmits } from 'vue';
import { useControl } from './P_5_C_3_control';
import { IProps } from './P_5_C_3_STATE';
import { useUi } from './P_5_C_3_UI';
import { vRepeatClick } from './P_5_C_3_util';

const props = defineProps<IProps>();
const emit = defineEmits(['update:currentValue', 'get_lead_score_list']);

const { state, increase, decrease } = useControl(props, emit);
const { ui } = useUi();
</script>