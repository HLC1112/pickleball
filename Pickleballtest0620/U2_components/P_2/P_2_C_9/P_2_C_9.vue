<template>
  <button
    id="P_2_E_15"
    class="uni-button-reset"
    :style="buttonStyle"
    :disabled="isDisabled"
    :loading="isLoading"
    @tap="handleClick"
  >
    Register
  </button>
</template>

<script setup lang="ts">
import { computed, CSSProperties } from 'vue';
import { buttonProps, buttonEmits } from './P_2_C_9_U9_DOMAIN';
import { appNavigate } from '../../../U5_router/U5_router'; // 导入路由服务

// --- 1. 定义 Props 和 Emits ---
const props = defineProps(buttonProps);
const emit = defineEmits(buttonEmits);

// --- 2. 状态计算 ---
// isLoading 和 isDisabled 的计算逻辑直接在这里定义，清晰明了
const isLoading = computed(() => props.loading);
const isDisabled = computed(() => props.disabled || props.loading);

// --- 3. 样式计算 ---
// 【重要】将您所有的样式逻辑集中在此处
// 使用 computed，使其能响应 isDisabled 状态的变化
const buttonStyle = computed((): CSSProperties => ({
  // 您原有的位置和基础样式
  left: '46.5px',
  top: '702px',
  width: '300px',
  height: '40px',
  borderRadius: '50px',
  background: 'linear-gradient(180deg, rgba(67,214,215,1) 0%,rgba(17,116,117,1) 100%)',
  zIndex: 3,
  position: 'absolute',
  border: 'none',
  color: 'white',
  fontSize: '16px',

  // 动态样式，根据 isDisabled 状态改变
  cursor: isDisabled.value ? 'not-allowed' : 'pointer',
  opacity: isDisabled.value ? 0.6 : 1,
  
  // 其他为了让按钮表现更好的样式
  transition: 'opacity 0.2s ease-in-out',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
}));

// --- 4. 事件处理 ---
// 点击后执行页面跳转
const handleClick = (event: any) => {
  if (isDisabled.value) {
    return;
  }
  emit('click', event);
  // 【重要】恢复页面跳转功能
  // 请确保这里的路径是您在 pages.json 中定义的正确路径
  appNavigate('/pages/RegisterSuccess/RegisterSuccess'); // 这是一个示例路径
};
</script>

<style scoped>
/* 重置 uni-app 按钮的默认样式 */
.uni-button-reset {
  padding: 0;
  margin: 0;
}
.uni-button-reset::after {
  border: none;
}
</style>