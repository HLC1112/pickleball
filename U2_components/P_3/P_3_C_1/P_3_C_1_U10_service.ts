// FILE: src/U2_components/P_3/P_3_C_1/P_3_C_1_U10_service.ts
import { bleDispatcher } from '../../../U10_service/S_1/S_1_M_4_U2_components';
// ⭐【关键改动】导入 DTO 和枚举
import { BLEBehavior, type BaseBehaviorDTO } from '../../../U13_dto/P_3_DTO';

export function closePage() {
  // ⭐【关键改动】创建符合 DTO 规范的对象
  const payload: BaseBehaviorDTO = {
    behavior: BLEBehavior.PAGE_3_CLOSE,
  };
  return bleDispatcher.dispatch(payload);
}