// // ===================================================================
// // FILE: src/U2_components/P_5/P_5_C_9/P_5_C_9_U9_DOMAIN.ts
// // ===================================================================
// /**
//  * 职责: 作为组件与“保存趣味时间设置”领域服务的适配器。
//  */

// import { P_6_D_2 } from '../../../U9_domain/U9_1_services/P_6_D_2';
// import { RepositoryUtil } from '../../../U7_utils/RepositoryUtil';
// import { E_1_17 } from '../../../U9_domain/U9_5_events/E_1_17';
// // 导入 DTO
// import type { FunTimeSettingsDTO } from '../../../U13_dto/P_6_DTO';

// export function useApi() {
//   /**
//    * saveSettings 现在接收一个完整的 DTO
//    */
//   const saveSettings = async (dto: FunTimeSettingsDTO) => {
//     try {
//       if (!dto.userId) {
//         return new E_1_17("用户未登录");
//       }
//       
//       const repository = RepositoryUtil.createRepository();
//       const funTimeService = new P_6_D_2(repository);

//       // 直接将 DTO 传递给领域服务
//       return await funTimeService.saveFunTimeSettings(dto);

//     } catch (error: any) {
//       return new E_1_17("客户端适配器异常: " + error?.message);
//     }
//   };

//   return {
//     saveSettings,
//   };
// }
