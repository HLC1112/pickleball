/**
 * @file U2_components/P_1/P_1_C_12/P_1_C_12_button_U9_DOMAIN.ts
 * @description 登录按钮的 Domain 代理文件。
  * 职责：
  * 1. 实例化领域服务。
  * 2. 封装领域服务调用，接收请求DTO，并返回响应DTO。
 */

import { UserAuthService } from '../../../U9_domain/U9_1_services/P_2_D_1';
import { RepositoryUtil } from '../../../U7_utils/RepositoryUtil';
import type {
  LoginCredentialsDTO,
} from '../../../U13_dto/P_1_DTO'; 
import type { LoginResponseDTO } from '../../../U13_dto/P_1_DTO';
import { E_1_10 } from '../../../U9_domain/U9_5_events/E_1_10';
import { E_1_11 } from '../../../U9_domain/U9_5_events/E_1_11';

export function useLoginService() {
    const repository = RepositoryUtil.createRepository();
    const loginService = new UserAuthService(repository);

    const login = async (credentials: LoginCredentialsDTO): Promise<LoginResponseDTO> => {
        try {
            const domainEvent = await loginService.D_1_10(credentials);

            if (domainEvent instanceof E_1_10) {
                const successResponse: any = { // Use 'any' temporarily for flexibility
                    authToken: domainEvent.authToken.value,
                    userID: domainEvent.userId.value, // Match API response field
                    userName: domainEvent.userName.value,
                    expirationTime: domainEvent.expirationTime.value,
                    refreshToken: domainEvent.refreshToken.value,
                    status: 0,
                    message: 'Login successful'
                };
                return successResponse;
            } else if (domainEvent instanceof E_1_11) {
                return { error: domainEvent.reason } as any;
            } else {
                return { error: 'Unknown domain event returned from login service.' } as any;
            }
        } catch (e: any) {
            console.error('[Domain] Exception during login service call:', e);
            return { error: e.message || 'An unexpected error occurred during login.' } as any;
        }
    };

    return {
        login
    };
}