// ===================================================================
// FILE: src/U2_components/P_4/P_4_C_3/P_4_C_3_U9_DOMAIN.ts (Reset Button)
// ===================================================================
/**
 * Domain 代理文件，用于重置比赛。
 */
import { RepositoryUtil } from '@/U7_utils/RepositoryUtil';
// 导入 DTO
import type { ResetGameDTO } from '@/U13_dto/P_7_DTO';
import { P_7_D_3 } from '../../../U9_domain/U9_1_services/P_7_D_3';

export function useResetGameService() {
  const repository = RepositoryUtil.createRepository();
  const resetService = new P_7_D_3(repository);

  // 封装 handle 方法以接收 DTO
  const resetScore = (dto: ResetGameDTO) => {
    return resetService.handle(dto);
  }

  return {
    resetScore,
  };
}