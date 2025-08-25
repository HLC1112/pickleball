// ===================================================================
// FILE: src/U2_components/P_4/P_4_C_11/P_4_C_11_control.ts
// ===================================================================
import { usePossessionStore } from './P_4_C_11_U4_STORE';

export function useControl() {
  // 从Store适配层获取响应式状态
  const { isVisible, ballCount } = usePossessionStore();
  
  // 将状态直接返回给Vue组件
  return {
    isVisible,
    ballCount,
  };
}