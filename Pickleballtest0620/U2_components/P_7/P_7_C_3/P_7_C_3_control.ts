// U2_components/P_7/P_7_C_3/P_7_C_3_control.ts
import { useRouter } from './P_7_C_3_U5_router';

export function useControl() {
  const { navigateToHome } = useRouter();
  
  const handleClick = () => {
    navigateToHome();
  };

  return {
    handleClick,
  };
}