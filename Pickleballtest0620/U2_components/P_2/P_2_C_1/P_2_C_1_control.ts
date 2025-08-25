import { appNavigate } from '../../../U5_router/U5_router';

export function useButtonControl() {

  const handleClick = () => {
    appNavigate('P_2_C_1');
  };

  return {
    handleClick,
  };
}