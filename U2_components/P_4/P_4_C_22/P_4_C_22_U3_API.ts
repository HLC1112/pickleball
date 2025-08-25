// ===================================================================
// FILE: U2_components/P_4/P_4_C_22/P_4_C_22_U3_API.ts (新文件)
// 职责: 封装 "Restart Action" 流程的第二个API调用 (提交并开始新游戏)
// ===================================================================
import { startNewGame as apiStartNewGame } from '@/U3_api/P_7_api';
import type { StartNewGameRequestDTO, StartNewGameResponseDTO } from '@/U13_dto/P_7_DTO';

export function useStartNewGameApi() {
    /**
     * 调用后端接口开始一个新游戏
     * @param params - 符合 StartNewGameRequestDTO 的请求对象
     * @returns Promise，解析后为符合 StartNewGameResponseDTO 的响应对象
     */
    const startNewGame = (params: StartNewGameRequestDTO): Promise<StartNewGameResponseDTO> => {
        // 此处直接复用全局API文件中已有的 startNewGame 函数
        return apiStartNewGame(params);
    };

    return {
        startNewGame,
    };
}