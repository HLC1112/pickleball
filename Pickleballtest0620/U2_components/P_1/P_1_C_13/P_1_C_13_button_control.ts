import { appNavigate } from '../../../U5_router/U5_router';

export function useButtonControl() {

  const handleClick = () => {
    appNavigate('P_1_C_13');
  };

  return {
    handleClick,
  };
}