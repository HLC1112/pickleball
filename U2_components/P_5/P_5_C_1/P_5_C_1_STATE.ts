// ===================================================================
// FILE: src/U2_components/P_5/P_5_C_1/P_5_C_1_STATE.ts (已修改)
// 职责: [REFACTOR] 简化Props，不再接收question对象。
// ===================================================================
import type { VoiceOption } from '@/U4_stores/Y_7';

// [REFACTOR] Props现在只定义v-model
export interface Props {
    modelValue?: string; // e.g., 'USM1'
}

// [REFACTOR] Emits现在用于v-model
export type Emits = (event: 'update:modelValue', newVoiceValue: string) => void;