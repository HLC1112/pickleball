import { defineModel } from 'vue';

export function useCheckboxState() {
  const model = defineModel<boolean>({ default: false });

  return {
    model,
  };
}