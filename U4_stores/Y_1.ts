/**
 * @file U4_stores/Y_1.ts
 * @description 用户认证状态管理 (已支持多键会话读取)
 */
import { defineStore } from 'pinia';
import { useP_7_store_3Store } from './Y_7';

// 【新增】定义新旧两个存储键
const NEW_USER_AUTH_STORAGE_KEY = 'funtime_user_auth_manual';
const OLD_USER_AUTH_STORAGE_KEY = 'auth';

interface AuthResponse {
  authToken: string;
  userId: string;
  userName: string;
  userRoles: string[];
  expirationTime: number | null;
  refreshToken: string;
  firstName?: string;
  lastName?: string;
  displayAs?: string;
    lastFastLoginStatus?: number | null;
    lastFastLoginMessage?: string | null;
}
interface UserState {
  authToken: string;
  userId: string;
  userName: string;
  userRoles: string[];
  expirationTime: number | null;
  refreshToken: string;
  firstName: string;
  lastName: string;
  displayAs: string;

  lastFastLoginStatus: number | null;
  lastFastLoginMessage: string | null;

  appleIdResponse: AuthResponse;
  facebookLoginResponse: AuthResponse;
}

export const useUserStore = defineStore('userStore', {
  state: (): UserState => ({
    authToken: '',
    userId: '',
    userName: '',
    userRoles: [],
    expirationTime: null,
    refreshToken: '',
    firstName: '',
    lastName: '',
    displayAs: '',
    lastFastLoginStatus: null,
    lastFastLoginMessage: null,
    appleIdResponse: { authToken: '', userId: '', userName: '', userRoles: [], expirationTime: null, refreshToken: '' },
    facebookLoginResponse: { authToken: '', userId: '', userName: '', userRoles: [], expirationTime: null, refreshToken: '' },
  }),

  getters: {
    isLoggedIn(state): boolean {
      const hasCredentials = !!state.authToken && !!state.userId;
      if (!hasCredentials) return false;
      if (state.expirationTime) {
        return new Date().getTime() <= state.expirationTime;
      }
      return true;
    },
  },

  actions: {

    /** 把用户会话保存到本地（双写：主键 & 兼容键） */
    saveUserToStorage() {
      const sessionData = {
        userId: this.userId,
        funTimeID: this.userId, // 兼容 apiClient 读取 funTimeID
        authToken: this.authToken,
        refreshToken: this.refreshToken,
        expirationTime: this.expirationTime,
        fName: this.firstName,
        lName: this.lastName,
        displayAs: this.displayAs || this.userName,
        userName: this.userName,

        // 最近一次 FastLogin 原文（按你的日志字段名保存）
        status:  this.lastFastLoginStatus,
        message: this.lastFastLoginMessage,
      };
      try {
        uni.setStorageSync(NEW_USER_AUTH_STORAGE_KEY, JSON.stringify(sessionData));
        uni.setStorageSync(OLD_USER_AUTH_STORAGE_KEY, JSON.stringify(sessionData));
        console.log('[UserStore] User session saved to local storage (both keys).');
      } catch (error) {
        console.error('[UserStore] Failed to save user session:', error);
      }
    },

    /** 从本地加载用户会话（双键读取，先主后辅） */
    loadUserFromStorage() {
      const tryParse = (raw: any) => {
        if (!raw) return undefined;
        if (typeof raw === 'string') {
          try { return JSON.parse(raw); } catch { return undefined; }
        }
        return raw;
      };

      try {
        const rawMain   = uni.getStorageSync(NEW_USER_AUTH_STORAGE_KEY);
        const rawCompat = uni.getStorageSync(OLD_USER_AUTH_STORAGE_KEY);
        const data = tryParse(rawMain) || tryParse(rawCompat);

        if (data) {
          // 过期判断
          if (data.expirationTime && new Date().getTime() > data.expirationTime) {
            console.log('[UserStore] Saved session has expired. Clearing storage.');
            uni.removeStorageSync(NEW_USER_AUTH_STORAGE_KEY);
            if (rawCompat) uni.removeStorageSync(OLD_USER_AUTH_STORAGE_KEY);
            return;
          }

          // 统一回填
          const displayName =
            (typeof data.userName === 'string' && data.userName.trim()) ||
            [data.fName, data.lName].filter(Boolean).join(' ').trim() ||
            '';

          this.setLoggedInUser({
            authToken: data.authToken || '',
            refreshToken: data.refreshToken || '',
            expirationTime: data.expirationTime ?? null,

            userId: String(data.userId ?? data.userID ?? data.funTimeID ?? '').trim(),
            userName: displayName,

            firstName: data.fName || '',
            lastName:  data.lName || '',
            displayAs: data.displayAs || displayName,

            lastFastLoginStatus:  typeof data.status === 'number' ? data.status : (typeof data.lastFastLoginStatus === 'number' ? data.lastFastLoginStatus : null),
            lastFastLoginMessage: data.message ?? data.lastFastLoginMessage ?? null,
          });

          console.log('[UserStore] User session loaded from local storage.');
        } else {
          console.log('[UserStore] No saved user session found.');
        }
      } catch (error) {
        console.error('[UserStore] Failed to load or parse user session:', error);
      }
    },


    /**
     * 登录成功：更新状态 + 立刻持久化（双写）
     */
    setLoggedInUser(userData: Partial<UserState>) {
      const processedUserData = { ...userData };
      if (processedUserData.userId != null) {
        processedUserData.userId = String(processedUserData.userId).trim();
      }
      console.log('[Store Action] setLoggedInUser 被调用', processedUserData);
      this.$patch(processedUserData);

      this.saveUserToStorage();

      // 用户登录成功后，加载该用户的游戏状态
      if (processedUserData.userId) {
        const gameStore = useP_7_store_3Store();
        gameStore.loadStateFromStorage(processedUserData.userId);
      }
    },

    /**
     * 登出：清空状态 + 移除两份本地会话
     */
    logoutUser() {
      console.log('[Store Action] logoutUser 被调用，清空会话...');
      const userIdToClear = this.userId;
      this.$reset();

      uni.removeStorageSync(NEW_USER_AUTH_STORAGE_KEY);
      uni.removeStorageSync(OLD_USER_AUTH_STORAGE_KEY);
      console.log('[UserStore] User session removed from local storage (both keys).');

      if (userIdToClear) {
        const gameStore = useP_7_store_3Store();
        gameStore.clearGameState(userIdToClear);
      }
      console.log('[Store Action] 用户会话已清空。');
    },
  },
});