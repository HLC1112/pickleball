/*
 * 文件: P_2_C_9_state.ts (已更新)
 * 职责: 从组件的 props 派生出 UI 状态。
 */
import { computed } from 'vue';
// 假设的 Domain 文件路径，它应该导出 buttonProps 的类型
import type { buttonProps } from './P_2_C_9_U9_DOMAIN'; 
import type { ExtractPropTypes } from 'vue';

// 从 props 定义中提取类型，这是一种更健壮的方式
type TButtonProps = ExtractPropTypes<typeof buttonProps>;

/**
 * useComponentState Hook
 * 接收组件的 props，并返回计算出的状态。
 * @param props - 组件的响应式 props 对象
 * @returns 包含 isLoading 和 isDisabled 计算属性的对象
 */
export function useComponentState(props: TButtonProps) {
  
  // isLoading 状态直接来源于父组件传递的 loading prop
  const isLoading = computed(() => props.loading || false);

  // isDisabled 状态是 `disabled` prop 或 `isLoading` 状态的组合
  // 当按钮被禁用或正在加载时，它都应该是不可点击的
  const isDisabled = computed(() => props.disabled || isLoading.value);

  return {
    isLoading,
    isDisabled,
  };
}
