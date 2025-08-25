// ===================================================================
// FILE: U2_components/P_4/P_4_C_3/P_4_C_3_U3_API.ts (已修改)
// 职责: 作为 P_4_C_3 组件与中央 UI API 服务的桥梁 (Facade)。
// ===================================================================
import { getRestartQuestions as apiGetRestartQuestions } from '@/U3_api/UI_api';
import type { QuestionDTO } from '@/U13_dto/UI_DTO';

export function useRestartQuestionsApi() {
    /**
     * 调用中央 API 服务获取“重新开始游戏”的问题
     * @returns Promise，解析后为问题数组
     */
    const getQuestions = async (): Promise<QuestionDTO[]> => {
        // 直接调用从中央API文件导入的函数
        const response = await apiGetRestartQuestions();
        if (response && Array.isArray(response.questions)) {
            return response.questions;
        }
        // 如果响应无效，返回空数组
        return [];
    };

    return {
        getQuestions,
    };
}