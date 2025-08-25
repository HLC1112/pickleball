import { ref } from 'vue';
import type { Props, Emits } from './P_4_C_20_STATE';

export function useControl(props: Props, emit: Emits) {
  const isModalOpen = ref(false);
 const handleClick = () => {
    emit('onClick');

    isModalOpen.value = !isModalOpen.value;
  };

  return {
    handleClick,
    isModalOpen,
  };
}