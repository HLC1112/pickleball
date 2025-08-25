// /*
//  * 文件: src/U2_components/P_5/P_5_C_9/P_5_C_9_U4_STORE.ts
//  * 职责: 适配中央 settingStore，暴露获取所有设置的功能。
//  * v2 (已修复): 根据真实的全局 Store 定义，移除了 voiceOptions 字段。
//  */

// // 1. 导入真正的 Pinia store。路径应指向您的 y_5.ts 文件。
// import { useSettingStore } from '../../../U4_stores/y_5';
// import { useUserStore } from '../../../U4_stores/Y_1'; // 假设这是用户 Store

// // 2. 在 ISettings 接口中移除 voiceOptions。
// //    此接口现在准确地描述了需要从全局 Store 读取并保存的数据。
// export interface ISettings {
//   userId: string;
//   currentVoice: string;
//   playTo: number;
//   winBy: number;
//   capPoints: number;
//   changeEnds: boolean;
//   maskInputSeconds: number;
//   lockRoc: boolean;
//   batteryAlarmThreshold: number;
//   funTimeId: string;
// }

// export function useStore() {
//   const settingStore = useSettingStore();
//   const userStore = useUserStore();

//   const getAllSettings = (): ISettings => {
//     console.log('[StoreAdapter] Reading all fields from settingStore');
    
//     // 3. 从 $state 中解构时，不再包含 voiceOptions。
//     const {
//       currentVoice,
//       playTo,
//       winBy,
//       capPoints,
//       changeEnds,
//       maskInput,
//       lockRoc,
//       batteryAlarm,
//       funTimeId,
//     } = settingStore.$state;

//     // 4. 返回的对象中也不再包含 voiceOptions。
//     return {
//       userId: userStore.userId,
//       currentVoice,
//       playTo,
//       winBy,
//       capPoints,
//       changeEnds,
//       maskInputSeconds: maskInput,
//       lockRoc,
//       batteryAlarmThreshold: batteryAlarm,
//       funTimeId,
//     };
//   };

//   return {
//     getAllSettings,
//   };
// }