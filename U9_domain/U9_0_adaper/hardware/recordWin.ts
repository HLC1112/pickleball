// FILE: src/U9_domain/adapter/hardware/recordWin.ts
/**
 * “赢球”事件适配层
 */
import { P_7_D_2 } from '@/U9_domain/U9_1_services/P_7_D_2';
import { RepositoryUtil } from '@/U7_utils/RepositoryUtil';
// ⭐【关键改动】导入 DTO
import type { RecordWinDTO } from '../../../U13_dto/P_7_DTO';

function createWinService() {
  const repo = RepositoryUtil.createRepository();
  return new P_7_D_2(repo);
}

/** * 统一入口 
 * ⭐【关键改动】函数现在接收一个 DTO 对象
 */
export function handleBallButton(dto: RecordWinDTO) {
  const winService = createWinService();
  return winService.handle(dto);
}
