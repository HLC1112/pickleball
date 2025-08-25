// FILE: src/U2_components/P_3/P_3_C_6/P_3_C_6_control.ts
// 职责: P_3_C_6 组件的逻辑控制器。

import { useP3C6Store } from './P_3_C_6_U4_STORE';

export function useP3C6Control() {
  // 从 Store Facade 获取组件所需的所有响应式数据
  const { isSearching } = useP3C6Store();

  // 将数据直接返回，供 .vue 文件使用
  return {
    isSearching,
  };
}
