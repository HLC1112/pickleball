// 导入新的统一路由服务
import { appNavigate } from '../../../U5_router/U5_router'; 
// 2. 导出一个专门用于此组件导航的 Hook
export function useComponentRouter() {
  /**
   * 导航到注册成功后的下一个页面。
   * 它会调用全局的 appNavigate，并传入此组件的ID ('P_2_C_9')。
   * 全局路由映射 (U5_map.ts) 会根据这个ID决定最终跳转到哪个页面 (例如 'P_1')。
   */
  const navigateOnRegisterSuccess = () => {
    console.log('[Component Router] 注册成功，触发导航...');
    appNavigate('P_2_C_9');
  };

  // 3. 返回包含导航方法的对象
  return {
    navigateOnRegisterSuccess,
  };
}
