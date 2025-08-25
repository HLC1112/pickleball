<template>
  <div v-if="state.isConnected">
    <div :style="ui.macAddressStyle">{{ state.macAddress }}</div>
    <div :style="ui.statusStyle.connected">Connected</div>
    <div :style="ui.forgetButtonStyle" @click="handleDisconnect">Forget</div>
  </div>
  <div v-else>
    <div :style="ui.macAddressStyle">--</div>
    <div :style="ui.statusStyle.disconnected">Not Connected</div>
  </div>
</template>

<script setup lang="ts">
import { defineProps } from 'vue';
import { useControl } from './P_6_C_1_control';
import type { IProps } from './P_6_C_1_STATE';
import { useUi } from './P_6_C_1_UI';

const props = defineProps<IProps>();
const { state, handleDisconnect } = useControl(props);
// UI hook 现在直接使用 control 返回的响应式 state
const { ui } = useUi(state); 
</script>
