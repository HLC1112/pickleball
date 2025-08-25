// FILE: src/U2_components/P_3/P_3_C_1/P_3_C_1_control.ts
// 职责: P_3_C_1 组件的逻辑控制器。

// 直接导入本地服务接口提供的函数
import { closePage } from './P_3_C_1_U10_service';

export function useP3C1Control() {

  /**
   * 处理点击事件的函数，暴露给 .vue 文件使用。
   */
  const handleClick = () => {
    console.log('[P_3_C_1_control] Close button clicked. Calling local service.');
    
    // 直接调用组件专属的、从 U10_service 文件导入的函数
    closePage();
  };

  return {
    handleClick,
  };
}
