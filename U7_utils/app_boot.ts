/*
 * ===================================================================
 * 文件: src/U7_utils/app_boot.ts (已修改)
 * 职责: App 启动时的核心初始化流程
 * ===================================================================
*/
import { useUserStore } from '@/U4_stores/Y_1';
import { useAutoLogin } from '@/U2_components/P_1/P_1_C_17/auto_login_control';
import { checkAppVersion } from '@/U3_api/App_api';

/**
 * 【重要】这是应用启动时应调用的主要函数。
 * 它会处理版本检查、会话恢复和自动登录。
 */
export async function initializeApp() {
  console.log('[AppBoot] Starting application initialization...');

  try {
    // 1. 检查应用版本 (并行执行，不阻塞后续流程)
    console.log('[AppBoot] Checking app version...');
    checkAppVersion({ version: '1.0.0' }).then(response => {
      if (response.status !== 0) {
        uni.showModal({
          title: 'Update Available',
          content: response.message || 'A new version is available.',
          showCancel: false,
        });
      }
      console.log('[AppBoot] App version check complete.');
    }).catch(err => {
      console.warn('[AppBoot] App version check failed, proceeding anyway:', err);
    });

    // 2. 加载并恢复用户会话
    console.log('[AppBoot] Attempting to load user session from storage...');
    const userStore = useUserStore();
    userStore.loadUserFromStorage();

    // ★ 改为以 token + userId 判断
    const hasLocalSession = !!userStore.authToken && !!userStore.userId;

    // 3. 如果会话恢复成功 (用户已登录)，则尝试快速登录以刷新 token
    if (hasLocalSession) {
      console.log('[AppBoot] Session restored. Attempting fast login to refresh token...');
      await useAutoLogin().execute();
    } else {
      console.log('[AppBoot] No active session found. User is logged out.');
    }

  } catch (error) {
    console.error('[AppBoot] An error occurred during app initialization:', error);
  } finally {
    console.log('[AppBoot] Initialization complete. Showing main screen.');
  }
}
