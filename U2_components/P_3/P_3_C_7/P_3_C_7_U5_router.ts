import { appNavigate as globalAppNavigate } from '../../../U5_router/U5_router'; // 导入全局的 appNavigate

/**
 * P_3_C_7 组件专属的路由管理
 * 封装了 P_3_C_7 相关的页面跳转逻辑。
 */
export function useRouter() {
  /**
   * 导航到 P_7 页面。
   * 这是 LET'S ROC! 按钮点击成功后的跳转目标。
   */
  function navigateToP7(): void {
    // 调用全局的 appNavigate 函数，并指定组件ID 'P_7'
    // 确保你的 '../../../U5_router/U5_router' 中的 navigationMap 正确配置了 'P_7' 的路径。
    globalAppNavigate('P_3_C_7');
  }

  return {
    navigateToP7,
  };
}