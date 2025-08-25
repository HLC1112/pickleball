// U2_components/P_2/P_2_C_8/P_2_C_8_control.ts
import { checkboxEmits } from './P_2_C_8_U9_DOMAIN';

type Emits = typeof checkboxEmits;

export function useControl(emit: (event: keyof Emits, ...args: any[]) => void) {
  const handleChange = (e: Event) => {
    const target = e.target as HTMLInputElement;
    // 触发 v-model 的更新
    emit('update:modelValue', target.checked);
    // 触发原生的 change 事件
    emit('change', target.checked);
  };

  return {
    handleChange,
  };
}