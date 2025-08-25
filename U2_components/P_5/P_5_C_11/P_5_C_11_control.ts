import { appNavigate } from '../../../U5_router/U5_router';
import type { Props, Emits } from './P_5_C_11_STATE';

export function useControl(props: Props, emit: Emits) {
  const handleClick = () => {
    emit('onClick');
    appNavigate('P_5_C_11');
  };

  return {
    handleClick,
  };
}