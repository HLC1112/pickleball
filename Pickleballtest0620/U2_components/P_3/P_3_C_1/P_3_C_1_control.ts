// U2_components/P_3/P_3_C_1/P_3_C_1_control.ts
import { appNavigate } from '../../../U5_router/U5_router';

export function useButtonControl() {

  const handleClick = () => {
    appNavigate('P_3_C_1');
  };

  return {
    handleClick,
  };
}