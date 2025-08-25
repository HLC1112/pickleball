<!-- U2_components/P_5/P_5_C_10/P_5_C_10.vue -->
<template>
  <!-- 改成纯文本容器，去除按钮默认皮肤风险 -->
  <div
    class="signout-text"
    role="button"
    tabindex="0"
    :aria-disabled="state.isLoading ? 'true' : 'false'"
    :style="ui.buttonStyle"
    @click="handleClick"
    @keydown.enter.prevent="handleClick"
    @keydown.space.prevent="handleClick"
  >
    Sign out
  </div>
</template>

<script setup lang="ts">
import { defineEmits } from 'vue';
import { useControl } from './P_5_C_10_control';
import { useUi } from './P_5_C_10_UI';

const emit = defineEmits(['user_logout']);
const { state, handleClick } = useControl({}, emit);
const { ui } = useUi(state);
</script>

<style scoped>
/* 纯文字：无边框、无背景、无阴影、无下划线 */
.signout-text {
  color: rgba(189, 49, 36, 1);        /* 红色文字 */
  font-size: 18px;
  line-height: 1.3;
  text-align: center;
  text-decoration: none;              /* 无下划线 */
  display: inline-block;
  padding: 8px 0;
  margin: 0;

  background: transparent !important;
  border: 0 !important;
  box-shadow: none !important;
  outline: none !important;
  border-radius: 0 !important;

  -webkit-appearance: none !important;
  appearance: none !important;
  -webkit-tap-highlight-color: transparent;

  cursor: pointer;
}
.signout-text:active { opacity: 0.7; }
.signout-text[aria-disabled="true"] { opacity: 0.5; cursor: not-allowed; }
</style>
