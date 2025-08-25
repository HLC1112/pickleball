/**
 * @file U2_components/P_2/C_9/P_2_C_9_control.ts
 * @description 注册按钮的控制层。
 * 职责：响应 UI 事件，编排表单验证(Y_2)、领域逻辑(U9)、会话更新(Y_1)和路由(U5)的调用。
 */

// 1. 从各适配层导入所需的 hooks 和函数
import { useComponentRouter } from './P_2_C_9_U5_router';
import { useRegistrationFormAdapter } from './P_2_C_9_U4_store'; //
import { domainRegisterUser } from './P_2_C_9_U9_DOMAIN';
import { useUserStore } from '../../../U4_stores/Y_1';
import { reportError } from '../../../U7_utils/errorReporter';

/**
 * 供 Vue 组件使用的核心控制 hook。
 * @param props - 从 Vue 组件传入的 props。
 * @param isLoading - 从 Vue 组件传入的、通过 v-model 创建的响应式 Ref<boolean>。
 * @returns 包含了事件处理函数和计算状态的对象。
 */
type Send = (event: any) => void;

export function useComponentControl(send: Send) {
    const { formData, validateForm } = useRegistrationFormAdapter();
    const { navigateOnRegisterSuccess } = useComponentRouter();
    const userStore = useUserStore();

    const handleClick = async () => {
	 console.log('[Control] Sending REGISTER event to FSM to start loading state...');
      send({ type: 'REGISTER', data: formData.value });

      try {
        const isFormValid = await validateForm();
        if (!isFormValid) {
            console.warn('[Control] Form validation failed.');
            console.log('[Control] Sending FAIL event to FSM to stop loading state.');
            send({ type: 'FAIL', error: 'Form validation failed' });
            return; 
        }

        const result = await domainRegisterUser({
            firstName: formData.value.firstName,
            lastName: formData.value.lastName,
            email: formData.value.email,
            phoneNumber: formData.value.phone,
            password: formData.value.password,
            confirmPassword: formData.value.confirmPassword,
            rememberAccountAndPassword: formData.value.rememberMe,
        });

        if (result.success && result.userId ) {
            console.log(`[Control] Registration successful! UserID: ${result.userId}`);
            const successPayload = { userId: result.userId, authToken: result.authToken || 'temp_token' };
            userStore.setLoggedInUser(successPayload);
            navigateOnRegisterSuccess();
            console.log('[Control] Sending SUCCESS event to FSM to stop loading state.');
            send({ type: 'SUCCESS', data: successPayload });
        } else {
          const errorMessage = result.error || 'Registration failed';
            console.error('[Control] Registration failed in domain:', errorMessage);
          await reportError({ module: 'P_2_C_9_Register', errorMessage });

            console.log('[Control] Sending FAIL event to FSM to stop loading state.');
            send({ type: 'FAIL', error: errorMessage });
        }
      } catch (e: any) {
        console.error('[Control] An exception occurred during registration:', e.message);
        await reportError({ module: 'P_2_C_9_Register_Exception', errorMessage: e.message, stackTrace: e.stack });
        
        console.log('[Control] Sending FAIL event to FSM to stop loading state.');
        send({ type: 'FAIL', error: e.message });
      }
    };

    return {
        handleClick,
    };
}
