import { buildProps, definePropType } from './P_4_C_5_util';

export const propsDef = buildProps({
});

export const emits = ['onClick', 'toggle_voice'];

export interface VoiceOption {
  id: string;
  name: string;
}

export type Props = typeof propsDef;
export type Emits = (event: 'onClick' | 'toggle_voice', payload?: VoiceOption) => void;