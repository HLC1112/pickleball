import { loginWithGoogle } from '../../../U3_api/P_2_api';
import { reportError } from '../../../U7_utils/errorReporter';
import { Ref } from 'vue';

type Emits = (event: 'login-success' | 'login-error', payload: any) => void;

/**
 * ★★★ 使用 uni.login(provider: 'google') 从原生 SDK 获取 Google idToken ★★★
 */
async function getGoogleIdTokenFromSDK(): Promise<string> {
  console.log('[Google Auth] Calling uni.login with provider: google...');
  return new Promise((resolve, reject) => {
    uni.login({
      provider: 'google',
      success: (loginRes) => {
        console.log('[Google Auth] uni.login success:', loginRes);
        const idToken = (loginRes as any)?.authResult?.id_token || (loginRes as any)?.authResult?.idToken;
        if (idToken) resolve(idToken);
        else reject(new Error('id_token not found in Google auth result.'));
      },
      fail: (err) => {
        console.error('[Google Auth] uni.login failed:', err);
        reject(new Error(err.errMsg || 'Failed to login with Google.'));
      }
    });
  });
}

export function useButtonControl(isLoading: Ref<boolean>, emit: Emits) {
  const handleClick = async () => {
    isLoading.value = true;
    try {
      // 1) 从原生 SDK 获取 idToken
      const idToken = await getGoogleIdTokenFromSDK();

      // 2) 调用后端 Google 登录
      const response = await loginWithGoogle({ idToken });

      // 3) 以是否返回 authToken 判定成功（更稳健，兼容不同后端实现）
      if (!(response as any)?.authToken) {
        throw new Error((response as any)?.message || 'Google login failed on the server.');
      }

      console.log('[Control] Google login successful, emitting to parent.');
      emit('login-success', response);

    } catch (error: any) {
      console.error('[Control] Google login failed:', error?.message || error);
      await reportError({
        module: 'P_1_C_15_GoogleLogin',
        errorMessage: error?.message || String(error),
        stackTrace: error?.stack,
      });
      emit('login-error', error?.message || 'Failed to login with Google.');
    } finally {
      isLoading.value = false;
    }
  };

  return { handleClick };
}
