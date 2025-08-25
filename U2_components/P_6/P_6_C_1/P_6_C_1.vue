<!-- FILE: src/U2_components/P_6/P_6_C_1/P_6_C_1.vue (已重构) -->
<template>
  <div :style="ui.wrapperStyle">
    <!-- 头部: 标题和连接状态 -->
    <div :style="ui.headerStyle">
      <span :style="ui.rocTitleStyle">ROC 1</span>
      <span v-if="state.isConnected" :style="ui.statusStyle.connected">Connected</span>
      <span v-else :style="ui.statusStyle.disconnected">Not connected</span>
    </div>
    
    <!-- 信息行: MAC 地址和忘记按钮 -->
    <div :style="ui.infoRowStyle">
      <div :style="ui.macAddressGroupStyle">
        <span :style="ui.macAddressLabelStyle">Mac Address:</span>
        <span :style="ui.macAddressValueStyle">{{ state.macAddress }}</span>
      </div>
      <button v-if="state.isConnected" :style="ui.forgetButtonStyle" @click="handleDisconnect">Forget</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useP6C1Control } from './P_6_C_1_control';
import { useUi } from './P_6_C_1_UI';

const { state, handleDisconnect } = useP6C1Control();
const { ui } = useUi();
</script>
