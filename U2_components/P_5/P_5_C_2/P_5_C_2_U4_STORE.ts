// /*
//  * 文件: U2_components/P_5/P_5_C_2/P_5_C_2_U4_STORE.ts
//  * 职责: 适配中央 settingStore，仅暴露 playTo 相关的读写。
//  */

// // 1. 导入真正的 Pinia store
// import { useSettingStore } from '../../../U4_stores/Y_5';

// export function useStore() {
//   // 2. 在 hook 内部获取 store 实例
//   const settingStore = useSettingStore();

//   /**
//    * 更新“Max Score” (playTo)
//    * @param score - 新的分数值
//    */
//   const updatePlayTo = (score: number) => {
//     console.log(`[StoreAdapter] Updating settingStore.playTo to: ${score}`);
//     // 3. 调用 Pinia store 的 action
//     settingStore.setPlayTo(score);
//   };

//   // 4. 导出适配器函数
//   return {
//     updatePlayTo,
//   };
// }