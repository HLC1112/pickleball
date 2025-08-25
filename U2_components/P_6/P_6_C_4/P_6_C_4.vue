<!-- FILE: src/U2_components/P_6/P_6_C_4/P_6_C_4.vue -->
<template>
  <!-- [已修改] 移除了绑定中的 .value -->
  <button :style="ui.buttonStyle" @click="handleClick" :disabled="isScanning">
    {{ isScanning ? 'Scanning…' : 'Connect ROCs' }}
  </button>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useP6C4Control } from './P_6_C_4_control';
import { useUi } from './P_6_C_4_UI';
import type { IState } from './P_6_C_4_STATE';

const { isScanning, handleClick } = useP6C4Control();

const state = computed<IState>(() => ({
  isScanning: isScanning.value,
}));
const computedProps = {
    isDisabled: isScanning,
};

const { ui } = useUi(state.value, computedProps);
</script>
