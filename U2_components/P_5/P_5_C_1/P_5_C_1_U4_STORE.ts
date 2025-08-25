// // ===================================================================
// // FILE: src/U2_components/P_5/P_5_C_1/P_5_C_1_U4_STORE.ts
// // 职责: 仅作为与全局Store (Y_7) 的数据通信接口，只读。
// // (此文件与P_4_C_5的Store适配层完全相同)
// // ===================================================================
// import { computed } from 'vue';
// import { useP_7_store_3Store } from '@/U4_stores/Y_7';

// export function useVoiceStore() {
//   const gameStore = useP_7_store_3Store();

//   // Getter: 响应式地获取当前语音
//   const currentVoice = computed(() => gameStore.currentVoice);
  
//   // Getter: 响应式地获取可选语音列表
//   const voiceOptions = computed(() => gameStore.voiceOptions);

//   return {
//     currentVoice,
//     voiceOptions,
//   };
// }