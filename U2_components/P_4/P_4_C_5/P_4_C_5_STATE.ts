// ===================================================================
// FILE: src/U2_components/P_4/P_4_C_5/P_4_C_5_STATE.ts (已修改)
// 职责: 定义组件的Props和Emits，此组件不需要Props。
// ===================================================================
import { buildProps } from './P_4_C_5_util';

export const propsDef = buildProps({});

export const emits = ['voiceChanged'];

export type Props = typeof propsDef;
export type Emits = (event: 'voiceChanged', newVoice: string) => void;