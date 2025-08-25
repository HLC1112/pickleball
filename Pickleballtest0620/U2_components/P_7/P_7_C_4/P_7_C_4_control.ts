// U2_components/P_7/P_7_C_4/P_7_C_4_control.ts
import { useRouter } from './P_7_C_4_U5_router';
import { useStore } from './P_7_C_4_U4_STORE';

export function useControl() {
  const { navigateToHome } = useRouter();
  const { setSkipPermanently } = useStore();
  
  const handleClick = () => {
    setSkipPermanently();
    navigateToHome();
  };

  return {
    handleClick,
  };
}