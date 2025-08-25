/**
 * @file auto_login_control.ts (已修改)
 * @description Orchestrates the auto-login process.
 */
import { useUserStore } from '../../../U4_stores/Y_1';
import { fastLogin } from './auto_login_U3_API';

export function useAutoLogin() {
  const userStore = useUserStore();

  // 只负责调用 API 和处理结果。是否需要调用由 app_boot.ts 决定
  const execute = async () => {
    try {
      // 没有任何可用 token/rt 则跳过
      if (!userStore.authToken && !userStore.refreshToken) {
        console.log('[AutoLogin] No local token/refresh token. Skip FastLogin.');
        return;
      }

      console.log('[AutoLogin] Performing fast login API call...');
      const response = await fastLogin({
        authToken: userStore.authToken || undefined,
        userID:    userStore.userId    || undefined,
      });

      if (response.authToken) {
        // 统一用户名：优先 displayAs；否则 fName + lName；再退化为空串
        const displayName =
          [response.fName, response.lName].filter(Boolean).join(' ').trim() ||
          '';

        console.log('[AutoLogin] Fast login successful. Updating user store.');
        userStore.setLoggedInUser({
          authToken: response.authToken,
          userId:    String(response.userID ?? '').trim(),
          userName:  displayName,

          // 新增：把 FastLogin 的姓名形态也存入 store（便于 UI 选择性使用）
          firstName: response.fName || '',
          lastName:  response.lName || '',
          displayAs: response.displayAs || displayName,

          // 新增：记录最近一次 FastLogin 结果（便于诊断/埋点）
          lastFastLoginStatus:  typeof response.status === 'number' ? response.status : null,
          lastFastLoginMessage: response.message ?? null,

          // 如果你有角色控制，这里仍保底
          userRoles: userStore.userRoles.length ? userStore.userRoles : ['user'],
        });
      } else {
        // 服务端明确返回但无 token —— 视为失败
        throw new Error(response.message || 'Fast login failed: No auth token returned.');
      }
    } catch (error: any) {
      console.error('[AutoLogin] An error occurred during fast login:', error?.message || error);
      // 注：不在这里强制 logout；避免把“可恢复的过期态”变成“彻底登出”
    }
  };

  return { execute };
}
