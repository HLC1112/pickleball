<!-- FILE: src/U2_components/P_6/P_6_C_3/P_6_C_3.vue -->
<template>
  <div :style="ui.scrollContainerStyle">
    <template v-if="availableDevices.length > 0">
      <div v-for="device in availableDevices" :key="device.deviceId" :style="ui.listItemContainerStyle()">
        <div :style="ui.deviceTextStyle">
          <!-- 显示设备名称，如果名称不存在则显示部分 deviceId 作为备用 -->
          {{ device.name || `Device (${device.deviceId.slice(-6)})` }}
        </div>
        <!-- 点击图标以连接设备 -->
        <div :style="ui.connectIconStyle" @click="handleConnect(device)" />
      </div>
    </template>
    <!-- 如果列表为空，显示提示信息 -->
    <div v-else :style="ui.emptyTextStyle">
      No Bluetooth devices found
    </div>
  </div>
</template>

<script setup lang="ts">
// 1. 从 control 文件导入逻辑
import { useP6C3Control } from './P_6_C_3_control';
// 2. 从 UI 文件导入样式
import { useUi } from './P_6_C_3_UI';

// 3. 从 control 文件获取所有响应式数据和方法
const { availableDevices, handleConnect } = useP6C3Control();

// 4. UI hooks
const { ui } = useUi();
</script>
