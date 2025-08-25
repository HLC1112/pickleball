// 文件: P_1_C_13_button_STATE.ts
import { ref, reactive } from 'vue';

export function useButtonState() {
  // 【新增】定义 isLoading 状态，并用 ref 包裹
  const isLoading = ref(false);

  const state = reactive({
    // 如果按钮有其他需要管理的响应式属性，可以放在这里
  });

  // 【修改】同时返回 isLoading 和 state
  return {
    isLoading,
    state,
  };
}