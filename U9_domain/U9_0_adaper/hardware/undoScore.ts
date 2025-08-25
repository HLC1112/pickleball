// FILE: src/U9_domain/adapter/hardware/undoScore.ts
/**
 * “撤销比分”事件适配层。
 * 负责调用 P_7_D_4 服务。
 */
import { P_7_D_4 } from '@/U9_domain/U9_1_services/P_7_D_4';
import { RepositoryUtil } from '@/U7_utils/RepositoryUtil';
// ⭐【关键改动】导入 DTO
import type { UndoLastScoreDTO } from '../../../U13_dto/P_7_DTO';

function createUndoService() {
    const repository = RepositoryUtil.createRepository();
    return new P_7_D_4(repository);
}

/**
 * 处理“同时按下”组合键事件的统一入口。
 * ⭐【关键改动】函数现在接收一个 DTO 对象
 */
export function handleUndoCombination(dto: UndoLastScoreDTO) {
    const undoService = createUndoService();
    return undoService.handle(dto);
}
