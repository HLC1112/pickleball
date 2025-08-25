<template>
  <div :style="ui.scrollContainerStyle">
    <template v-if="availableDevices.length > 0">
      <div v-for="device in availableDevices" :key="device.deviceId" :style="ui.listItemContainerStyle()">
        <div :style="ui.deviceTextStyle">
          {{ device.name || 'Unknown Device' }}
        </div>
        <img
          :src="ui.connectIconSrc"
          :style="ui.connectIconStyle"
          @click="handleConnect(device)"
          alt="Connect"
        />
      </div>
    </template>
    <div v-else :style="ui.emptyTextStyle">
      No Bluetooth devices found
    </div>
  </div>
</template>

<script setup lang="ts">
import { useControl } from './P_6_C_3_control';
import { useUi } from './P_6_C_3_UI';

const { availableDevices, handleConnect } = useControl();
const { ui } = useUi();
</script>