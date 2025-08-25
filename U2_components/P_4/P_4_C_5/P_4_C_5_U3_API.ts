export function useApi() {
  return {};
}// ===================================================================
// FILE: src/U2_components/P_4/P_4_C_5/P_4_C_5_U3_API.ts (重写版)
// 职责: UI 侧的“语音包切换”API：本地持久化 + 可选预加载 + 路径解析
// 说明: 不再调用领域服务 P_7_D_5；此处只做 UI 辅助能力。
// ===================================================================
type StoragePayload = Record<string, string>; // { [userId]: voiceCode }

export function useVoiceApi() {
  const STORAGE_KEY = 'voicePreference';

  /**
   * 生成静态音频文件 URL:
   * /static/audio/<voiceCode>/<file>.mp3
   */
  const resolveAudioUrl = (voiceCode: string, fileKey: string): string => {
    return `/static/audio/${voiceCode}/${fileKey}.mp3`;
  };

  /**
   * 本地持久化用户语音偏好（localStorage 优先，其次 uni.setStorage）
   */
  const persistVoicePreference = async (userId: string, voiceCode: string): Promise<void> => {
    // 1) localStorage
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const data: StoragePayload = raw ? JSON.parse(raw) : {};
      data[userId] = voiceCode;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      return;
    } catch (e) {
      // ignore and fallback
    }
    // 2) uni.setStorage
    try {
      await new Promise<void>((resolve, reject) => {
        if (typeof uni === 'undefined' || !uni.setStorage) return resolve();
        uni.setStorage({
          key: `${STORAGE_KEY}:${userId}`,
          data: voiceCode,
          success: () => resolve(),
          fail: (err: any) => reject(err),
        });
      });
    } catch (e) {
      // 持久化失败不影响继续使用
      throw e;
    }
  };

  /**
   * 预加载某个语音包的一批常用音频资源（在浏览器有 Audio 构造器时有效）
   * 失败不抛出，避免阻塞业务流程。
   */
  const preloadVoiceAssets = async (voiceCode: string, keys: string[]): Promise<void> => {
    if (typeof Audio === 'undefined') {
      // 非浏览器环境（如小程序/原生）跳过预加载
      return;
    }
    await Promise.all(
      keys.map((k) => {
        return new Promise<void>((resolve) => {
          try {
            const a = new Audio();
            a.preload = 'auto';
            a.src = resolveAudioUrl(voiceCode, k);
            // 成功或失败都释放
            a.oncanplaythrough = () => resolve();
            a.onerror = () => resolve();
            // Safari 某些情况下需要触发一次加载
            a.load?.();
          } catch {
            resolve();
          }
        });
      })
    );
  };

  return {
    resolveAudioUrl,
    persistVoicePreference,
    preloadVoiceAssets,
  };
}
