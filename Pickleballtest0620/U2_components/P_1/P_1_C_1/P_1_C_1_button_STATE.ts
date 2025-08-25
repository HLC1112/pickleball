import { ref, reactive } from 'vue';

interface ButtonProps {
  label: string;
}

export function useButtonState() {
  const props = reactive<ButtonProps>({
    label: "Let's ROC!",
  });

  const isLoading = ref<boolean>(false);

  return {
    props,
    isLoading,
  };
}