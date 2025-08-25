import { reactive, defineModel } from 'vue';

interface InputProps {
  placeholder: string;
}

export function useInputState() {
  const props = reactive<InputProps>({
    placeholder: '*Please enter your password',
  });
  
  const model = defineModel<string>();

  return {
    props,
    model,
  };
}