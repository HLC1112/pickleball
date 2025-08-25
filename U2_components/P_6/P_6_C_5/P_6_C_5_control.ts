// FILE: src/U2_components/P_6/P_6_C_5/P_6_C_5_control.ts
// 职责: P_6_C_5 组件的逻辑控制器。

import { useRouter } from './P_6_C_5_U5_router';

export function useP6C5Control() {
  // 1. 从 Router Facade 获取导航函数
  const { goBack } = useRouter();

  /**
   * 处理按钮点击事件，直接调用导航函数。
   */
  const handleClick = () => {
    console.log('[P_6_C_5_control] OK button clicked. Triggering navigation.');
    goBack();
  };

  return {
    handleClick,
  };
}
