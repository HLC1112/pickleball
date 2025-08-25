import type { Props, Emits } from './P_4_C_2_STATE';

export function useControl(props: Props, emit: Emits) {
  const handleClick = () => {
    emit('onClick');
  };

  return {
    handleClick,
  };
}