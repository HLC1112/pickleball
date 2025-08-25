/**
 * @file U9_domain/U9_0_adapter/game/P_4_doamin.ts
 * @description “初始化比赛”的领域适配层。
 * 职责: 封装 P_7_D_1 服务的创建和调用逻辑，供上层使用。
 */
import { P_7_D_1 } from '@/U9_domain/U9_1_services/P_7_D_1';
import { RepositoryUtil } from '@/U7_utils/RepositoryUtil';
import type { InitializeGameDTO } from '@/U13_dto/P_7_DTO';
import { E_1_18 } from '@/U9_domain/U9_5_events/E_1_18';
import { E_1_19 } from '@/U9_domain/U9_5_events/E_1_19';

/**
 * 创建并返回一个 P_7_D_1 服务的实例。
 * @returns {P_7_D_1}
 */
function createGameInitService(): P_7_D_1 {
    const repo = RepositoryUtil.createRepository();
    return new P_7_D_1(repo);
}

/**
 * 供外部调用的统一入口函数，用于初始化比赛。
 * @param dto - 符合 InitializeGameDTO 接口的数据对象。
 * @returns {Promise<E_1_18 | E_1_19>} 返回领域事件。
 */
export function initializeGame(dto: InitializeGameDTO): Promise<E_1_18 | E_1_19> {
    const service = createGameInitService();
    return service.handle(dto);
}
