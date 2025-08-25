// U2_components/P_5/P_5_C_4/P_5_C_4.vue
<template>
  <div>
    <div
      :style="ui.noButtonStyle"
      @click="handleSelect('No')"
    >
      No
    </div>
    <div
      :style="ui.yesButtonStyle"
      @click="handleSelect('Yes')"
    >
      Yes
    </div>
  </div>
</template>

<script setup lang="ts">
import { defineProps, defineEmits } from 'vue';
import { useControl } from './P_5_C_4_control';
import { IProps } from './P_5_C_4_STATE';
import { useUi } from './P_5_C_4_UI';

const props = defineProps<IProps>();
const emit = defineEmits(['update:currentValue']);

const { state, handleSelect } = useControl(props, emit);
const { ui } = useUi(state);
</script>