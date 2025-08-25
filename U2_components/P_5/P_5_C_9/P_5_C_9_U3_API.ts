// /*
//  * 文件: src/U2_components/P_5/P_5_C_9/P_5_C_9_U3_API.ts
//  * 职责: 作为组件与“保存趣味时间设置”领域服务的适配器。
//  * v2 (已修复):
//  * - SaveSettingsPayload 中移除 voiceOptions。
//  * - 在调用领域服务时，自行提供静态的 voiceOptions 列表。
//  */

// // 1. 导入相关依赖
// import { P_6_D_2 } from '../../../U9_domain/U9_1_services/P_6_D_2';
// import { RepositoryUtil } from '../../../U7_utils/RepositoryUtil';
// import { useUserStore } from '../../../U4_stores/Y_1';
// import type { E_1_16 } from '../../../U9_domain/U9_5_events/E_1_16';
// import { E_1_17 } from '../../../U9_domain/U9_5_events/E_1_17';
// // 2. 导入的 ISettings 类型已经不包含 voiceOptions
// import type { ISettings } from "./P_5_C_9_U4_STORE";

// // 3. SaveSettingsPayload 是 ISettings 的子集，去掉了 userId
// export type SaveSettingsPayload = Omit<ISettings, 'userId' | 'funTimeId'>;


// export function useApi() {
//   const saveSettings = async (payload: SaveSettingsPayload): Promise<E_1_16 | E_1_17> => {
//     try {
//       const userStore = useUserStore();
//       const userId = userStore.userId;

//       if (!userId) {
//         return new E_1_17("用户未登录");
//       }
      
//       const repository = RepositoryUtil.createRepository();
//       const funTimeService = new P_6_D_2(repository);

//       // 4. 【关键变更】在这里定义或获取静态的 voiceOptions 列表。
//       //    这与您旧代码 P_6_E_10.ts 的行为保持了一致。
//       const staticVoiceOptions = ["USF1", "SPF1", "USM1", "SPM1"];

//       // 5. 调用领域服务，传入从 payload 获取的动态设置，以及此处的静态 voiceOptions
//       const result = await funTimeService.saveFunTimeSettings(
//         userId,
//         staticVoiceOptions,             // <-- 使用静态列表
//         payload.currentVoice,
//         payload.playTo,
//         payload.winBy,
//         payload.capPoints,
//         payload.changeEnds,
//         payload.maskInputSeconds,
//         payload.lockRoc,
//         payload.batteryAlarmThreshold
//       );
      
//       return result;

//     } catch (error: any) {
//       return new E_1_17("客户端适配器异常: " + error?.message);
//     }
//   };

//   return {
//     saveSettings,
//   };
// }