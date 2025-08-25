import { appNavigate } from '../../../U5_router/U5_router';
import type { Props, Emits } from './P_4_C_4_STATE';

export function useControl(props: Props, emit: Emits) {
  const handleClick = () => {
    emit('onClick');
    appNavigate('P_4_C_4');
  };

  return {
    handleClick,
  };
}