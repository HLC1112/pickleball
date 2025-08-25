<template>
  <div :style="ui.wrapper">
    <label :style="ui.label">Color:</label>
    <picker
      mode="selector"
      :style="ui.picker"
      :range="colorList"  
      :value="selectedIndex"
      @change="handleSelect"
    >
      <view :style="ui.pickerView">
        {{ selectedDisplay || 'Select Color' }}
      </view>
    </picker>
  </div>
</template>

<script setup lang="ts">
import { useControl } from './P_6_C_6_control';
import { useUi } from './P_6_C_6_UI';

const { colorList, selectedDisplay, selectedIndex, handleSelect } = useControl();
const { ui } = useUi();
</script>
