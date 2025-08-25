// FILE: src/U2_components/P_3/P_3_C_4/P_3_C_4_control.ts
// 职责: P_3_C_4 组件的逻辑控制器。

import { useP3C4Store } from './P_3_C_4_U4_STORE';

export function useP3C4Control() {
  // 从 Store Facade 获取组件所需的所有响应式数据
  const storeData = useP3C4Store();

  // 将数据直接返回，供 .vue 文件使用
  return {
    ...storeData,
  };
}
