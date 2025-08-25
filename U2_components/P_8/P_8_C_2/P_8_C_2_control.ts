// U2_components/P_8/P_8_C_2/P_8_C_2_control.ts
import { useRouter } from './P_8_C_2_U5_router';

export function useControl(emit: (event: 'onClick') => void) {
  const { navigateToTarget } = useRouter();

  const handleClick = () => {
    emit('onClick');
    navigateToTarget();
  };

  return {
    handleClick,
  };
}