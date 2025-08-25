// U2_components/P_5/P_5_C_10/P_5_C_10_control.ts
import { reactive } from 'vue';
import { initialState, IState } from './P_5_C_10_STATE';
import { domainLogout } from './P_5_C_10_U9_DOMAIN';
import { appNavigate } from '../../../U5_router/U5_router';

export function useControl(props: any, emit: any) {
  const state: IState = reactive(initialState);

  const handleClick = () => {
    if (state.isLoading) return;

    state.isLoading = true;

    try {
      // 如果外层有监听，可以继续发事件（不强制要求外层处理）
      emit?.('user_logout');

      // 统一在组件内部清理会话并导航到首页/登录
      domainLogout();
      appNavigate('P_5_C_10'); 

    } catch (error) {
      console.error('退出登录操作失败:', error);
      uni.showToast({
        title: '退出登录失败，请稍后重试',
        icon: 'none',
      });
    } finally {
      state.isLoading = false;
    }
  };

  return {
    state,
    handleClick,
  };
}
