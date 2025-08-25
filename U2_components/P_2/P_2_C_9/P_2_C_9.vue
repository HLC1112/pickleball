<template>
  <button
    id="P_2_E_15"
    class="uni-button-reset"
    :style="buttonStyle"
    :disabled="isDisabled"
    :aria-busy="isLoading"
    @tap="handleClick"
  >
    <!-- 根据加载状态切换按钮文本 -->
    <span v-if="isLoading">Registering...</span>
    <span v-else>Register</span>
  </button>
</template>

<script setup lang="ts">
import { computed, CSSProperties } from 'vue';
import { useComponentControl } from './P_2_C_9_control';
import { useAppMachine } from '../../../U14_FSM/useAppMachine'; // ★★★ 引入 FSM Hook

// --- 1. 获取 FSM 状态 ---
const { state, send } = useAppMachine();

// --- 2. 实例化 Control Hook, 注入 send 方法 ---
const { handleClick } = useComponentControl(send);

// --- 3. UI 状态由 FSM 驱动 ---
const isLoading = computed(() => state.value.matches('registering'));
const isDisabled = computed(() => state.value.matches('registering'));

// --- 4. 定义 UI 样式 ---
const buttonStyle = computed((): CSSProperties => ({
    left: '46.5px',
    top: '702px',
    width: '300px',
    height: '40px',
    borderRadius: '50px',
    background: 'linear-gradient(180deg, rgba(67,214,215,1) 0%, rgba(17,116,117,1) 100%)',
    zIndex: 3,
    position: 'absolute',
    border: 'none',
    color: 'white',
    fontSize: '16px',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    transition: 'opacity 0.2s ease-in-out',
    // 关键: cursor 和 opacity 直接依赖 control 返回的 isDisabled 状态
    cursor: isDisabled.value ? 'not-allowed' : 'pointer',
    opacity: isDisabled.value ? 0.6 : 1,
}));
</script>

<style scoped>
/* uni-app 按钮样式重置 */
.uni-button-reset {
  padding: 0;
  margin: 0;
  line-height: 1;
  text-align: center;
}
.uni-button-reset::after {
  border: none;
}
</style>
