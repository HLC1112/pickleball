import { reactive } from 'vue';

interface ButtonProps {
  url: string;
  label: string;
}

export function useButtonState() {
  const props = reactive<ButtonProps>({
    url: '',
    label: 'F. A. Q.',
  });

  return {
    props,
  };
}