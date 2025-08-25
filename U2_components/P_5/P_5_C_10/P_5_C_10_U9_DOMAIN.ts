/*
 * 文件: U2_components/P_5/P_5_C_10/P_5_C_10_U9_DOMAIN.ts
 * 职责: 退出登录业务流程。
 */

import { useUserSessionActions } from './P_5_C_10_U4_STORE';

/**
 * 【重要修改】执行纯前端的退出登录逻辑
 * 只清理前端的状态和缓存。
 */
export function domainLogout() {
  console.log('[Domain] 开始执行纯前端退出登录流程...');
  
  const { clearUserSession } = useUserSessionActions();

  try {
    clearUserSession();
    
    console.log('[Domain] 前端用户数据清理完毕。');

  } catch (error) {
    console.error('[Domain] 清理前端数据时发生错误:', error);
  }
}