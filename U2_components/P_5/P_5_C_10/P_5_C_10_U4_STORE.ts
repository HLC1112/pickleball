/*
 * 文件: U2_components/P_5/P_5_C_10/P_5_C_10_U4_STORE.ts
 * 职责: 提供清理用户会话状态和本地缓存的真实功能。
 */

// 1. 导入您应用中真实的全局用户 Store
//    (根据您之前的组件，我们假设它位于 U4_stores/Y_1.ts)
import { useUserStore } from '../../../U4_stores/Y_1'; 
export function useUserSessionActions() {
  /**
   * 清理 Pinia Store 和 uni.storage 中的用户数据
   */
  const clearUserSession = () => {
    console.log('[Store] 开始清理用户会话数据...');
    
    // 2. 获取 Pinia store 的实例
    const userStore = useUserStore();

    // 3. 调用 Pinia 的 $reset() 方法，将 store 恢复到初始状态
    userStore.logoutUser();

    // 4. 从本地存储中移除持久化的用户认证信息
    uni.removeStorageSync('funtime_user_auth');
    console.log('[Store] uni.storage 中的 "funtime_user_auth" key 已被移除。');
    
    console.log('[Store] 用户会话数据清理完毕。');
  };

  return {
    clearUserSession,
  };
}