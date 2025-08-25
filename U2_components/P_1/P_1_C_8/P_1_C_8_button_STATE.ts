import { reactive } from 'vue';

interface DialogProps {
  visible: boolean;
}

export function useDialogState() {
  const props = reactive<DialogProps>({
    visible: false,
  });

  return {
    props,
  };
}