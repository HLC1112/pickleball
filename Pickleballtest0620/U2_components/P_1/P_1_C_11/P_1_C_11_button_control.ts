import { WritableComputedRef } from 'vue';

export function useCheckboxControl(model: WritableComputedRef<boolean>) {
  const handleChange = () => {
    model.value = !model.value;
  };

  return {
    handleChange,
  };
}