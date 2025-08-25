// U2_components/P_5/P_5_C_8/P_5_C_8.vue
<template>
  <div :style="ui.displayBoxStyle">
    {{ state.gameId }}
  </div>
</template>

<script setup lang="ts">
import { defineProps, defineEmits } from 'vue';
import { useControl } from './P_5_C_8_control';
import { IProps } from './P_5_C_8_STATE';
import { useUi } from './P_5_C_8_UI';

const props = defineProps<IProps>();
const emit = defineEmits(['get_user_ID']);

const { state } = useControl(props, emit);
const { ui } = useUi();
</script>