import { ref } from 'vue';

type Emits = (event: 'close') => void;

export function useDialogControl(emit: Emits) {
  const handleClose = () => {
    emit('close');
  };

  return {
    handleClose,
  };
}