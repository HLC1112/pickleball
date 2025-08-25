<template>
  <button
    class="uni-button-reset"
    :style="buttonStyle"
    :loading="state.matches('authenticating')"
    :disabled="state.matches('authenticating')"
    @tap="handleClick"
  >
    Log in
  </button>
</template>

<script setup lang="ts">
import { useButtonControl } from './P_1_C_12_button_control';
import { useButtonStyle } from './P_1_C_12_button_UI';
// 路径已更新到 U14_FSM
import { useAppMachine } from '@/U14_FSM/useAppMachine'; 

const props = defineProps<{
  email: string;
  password: string;
  rememberMe: boolean;
}>();

const emit = defineEmits(['login-success', 'login-error']);

// 1. 从 useAppMachine 中同时获取 state 和 send 方法
const { state, send } = useAppMachine(); 
const { handleClick } = useButtonControl(props, emit, send); 
const { buttonStyle } = useButtonStyle();
</script>

<style scoped>
/* [修复] 重新格式化样式以移除无效字符 */
.uni-button-reset {
  padding: 0;
  margin: 0;
  border: none;
  background-color: transparent;
}
.uni-button-reset::after {
  border: none;
}
</style>
