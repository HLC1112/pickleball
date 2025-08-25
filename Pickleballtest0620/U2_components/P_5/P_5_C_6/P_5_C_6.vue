// U2_components/P_5/P_5_C_6/P_5_C_6.vue
<template>
  <div>
    <div
      :style="ui.noButtonStyle"
      @click="handleSelect(false)"
    >
      No
    </div>
    <div
      :style="ui.yesButtonStyle"
      @click="handleSelect(true)"
    >
      Yes
    </div>
  </div>
</template>

<script setup lang="ts">
import { defineProps, defineEmits } from 'vue';
import { useControl } from './P_5_C_6_control';
import { IProps } from './P_5_C_6_STATE';
import { useUi } from './P_5_C_6_UI';

const props = defineProps<IProps>();
const emit = defineEmits(['update:currentValue']);

const { state, handleSelect } = useControl(props, emit);
const { ui } = useUi(state);
</script>