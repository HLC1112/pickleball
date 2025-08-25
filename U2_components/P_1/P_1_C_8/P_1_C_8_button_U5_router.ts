// U2_components/P_1/P_1_C_8/P_1_C_8_button_U5_router.ts

import { appNavigate } from '../../../U5_router/U5_router';

/**
 * 这个Hook专门负责处理登录成功后的导航逻辑
 */
export function useLoginSuccessRouter() {
  
  /**
   * 执行跳转到主页的操作
   */
  const navigateToHome = () => {
    console.log('[LoginSuccessRouter] 登录成功，正在跳转到主页...');
    appNavigate('P_1_C_8');
  };

  return {
    navigateToHome,
  };
}
