/**
 * @file U2_components/P_2/C_9/P_2_C_9_U9_domain.ts
 * @description 组件专属的 Domain 适配层 (已使用工厂模式重构)。
 * 职责：
 * 1. 导入本业务场景所需的数据契约 (DTO)。
 * 2. 封装领域服务的调用，将领域事件转换为 control 层易于处理的结果对象。
 */

// --- 1. 从全局 U9_domain 和 U7_utils 导入核心业务逻辑和依赖 ---
import { UserRegistrationService } from '../../../U9_domain/U9_1_services/P_1_D_1';
import { RepositoryUtil } from '../../../U7_utils/RepositoryUtil'; 
// 【关键改动】从指定文件导入 DTO 对象
import { DTO_P2C9_Register_I_1 } from '../../../U13_dto/P_2_DTO';
import { DTO_P2C9_Register_O_1 } from '../../../U13_dto/P_2_DTO';


// --- 2. 领域服务调用封装 (Domain Service Call) ---
/**
 * 封装并执行完整的用户注册业务流程。
 * @param formData - 从 UI 收集的、符合 RegistrationFormData 接口的 DTO 对象。
 * @returns Promise<RegistrationResult> - 一个包含成功或失败信息的 Promise。
 */
export async function domainRegisterUser(formData: DTO_P2C9_Register_I_1): Promise<DTO_P2C9_Register_O_1> {
    console.log('[C9_DOMAIN] 开始执行注册业务流程...', formData);

    try {
        // --- 依赖注入 (Dependency Injection) ---
        // 使用 RepositoryUtil 工厂方法来创建和注入所有仓储依赖
        const repository = RepositoryUtil.createRepository();

        // 实例化领域服务，并注入由工厂创建的通用仓储
        const registrationService = new UserRegistrationService(repository);
        
        // --- 调用领域服务 ---
        console.log('[C9_DOMAIN] 正在调用 UserRegistrationService.D_1_11...');
        
        // 直接将 DTO 对象作为参数传递
        const domainEvent = await registrationService.D_1_11(formData);
        
        // --- 结果转换 ---
        // 将领域事件转换为 control 层易于处理的结果对象
        if ('userId' in domainEvent) { // 判断是否为成功事件 E_1_12
            console.log('[C9_DOMAIN] 领域服务返回成功事件 E_1_12');
            return {
                success: true,
                userId: domainEvent.userId.value,
            };
        } else { // 否则为失败事件 E_1_13
            console.error('[C9_DOMAIN] 领域服务返回失败事件 E_1_13:', domainEvent.reason);
            return {
                success: false,
                error: domainEvent.reason,
            };
        }

    } catch (error: any) {
        console.error('[C9_DOMAIN] 在执行注册流程时捕获到未知异常:', error);
        return {
            success: false,
            error: error.message || 'An unexpected error occurred.',
        };
    }
}