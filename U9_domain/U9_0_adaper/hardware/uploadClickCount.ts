// FILE: src/U9_domain/adapter/hardware/uploadClickCount.ts
/**
 * “拍击按钮”事件适配层
 */
import { P_7_D_6 } from '@/U9_domain/U9_1_services/P_7_D_6';
import { RepositoryUtil } from '@/U7_utils/RepositoryUtil';
// ⭐【关键改动】导入 DTO
import type { HandleRacketPressDTO } from '../../../U13_dto/P_7_DTO';


function createRacketPressService() {
  const repo = RepositoryUtil.createRepository();
  return new P_7_D_6(repo);
}

/** * 统一入口
 * ⭐【关键改动】函数现在接收一个 DTO 对象
 */
export function handleRacketButton(dto: HandleRacketPressDTO) {
  const service = createRacketPressService();
  return service.handle(dto);
}