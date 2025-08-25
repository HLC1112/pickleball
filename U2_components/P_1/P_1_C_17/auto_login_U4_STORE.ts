// =================================================================
// FILE: src/U2_components/P_1/P_1_C_17/auto_login_U4_STORE.ts (已修复)
// =================================================================
/**
 * @file auto_login_U4_STORE.ts
 * @description Store 代理文件 (精确接口版)
 *
 * @description 核心职责:
 * 创建并导出一个专用的 Hook `useAutoLoginStore`，
 * 此 Hook 只返回自动登录流程所必需的 `isLoggedIn` getter 和 `updateState` action。
 */

import { computed } from 'vue';
import { useUserStore } from '../../../U4_stores/Y_1';

/**
 * 专用于自动登录逻辑的 Hook。
 */
export function useAutoLoginStore() {
    // 1. 在 Hook 内部获取完整的 store 实例
    const userStore = useUserStore();

    // 2. 只把控制层需要的状态和方法暴露出去
    return {
        // 直接从 getter 创建一个计算属性
        isLoggedIn: computed(() => userStore.isLoggedIn),
        
        // ⭐【关键修复】将调用的方法从不存在的 `updateState` 修正为实际存在的 `setLoggedInUser`。
        // 我们在这里仍然将其导出为 `updateState`，这样控制层就不需要修改了。
        updateState: (payload: any) => userStore.setLoggedInUser(payload),
    };
}