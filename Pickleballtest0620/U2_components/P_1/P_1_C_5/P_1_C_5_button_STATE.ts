import { ref, reactive } from 'vue';

interface ButtonProps {
  label: string;
}

export function useButtonState() {
  const props = reactive<ButtonProps>({
    label: "",
  });

  const isLoading = ref<boolean>(false);

  return {
    props,
    isLoading,
  };
}