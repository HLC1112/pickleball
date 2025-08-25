// U2_components/P_7/P_7_C_1/P_7_C_1_control.ts
import { IProps } from './P_7_C_1_STATE';

export function useControl(props: IProps, emit: (event: 'update:modelValue', value: string) => void) {

  const onInput = (event: Event) => {
    const target = event.target as HTMLInputElement;
    emit('update:modelValue', target.value);
  };

  return {
    onInput,
  };
}