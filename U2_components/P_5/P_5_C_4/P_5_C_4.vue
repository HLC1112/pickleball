// U2_components/P_5/P_5_C_4/P_5_C_4.vue (已修改)
<template>
  <div>
    <div :style="ui.noButtonStyle" @click="handleSelect(noAnswerCode)">No</div>
    <div :style="ui.yesButtonStyle" @click="handleSelect(yesAnswerCode)">Yes</div>
  </div>
</template>

<script setup lang="ts">
import { useControl } from './P_5_C_4_control';
import type { IProps, Emits } from './P_5_C_4_STATE';
import { useUi } from './P_5_C_4_UI';

const props = defineProps<IProps>();
const emit = defineEmits<Emits>();

const { state, handleSelect, yesAnswerCode, noAnswerCode } = useControl(props, emit);
const { ui } = useUi(state);
</script>