// U2_components/P_8/P_8_C_1/P_8_C_1_U5_router.ts
import { appNavigate } from '../../../U5_router/U5_router';

export function useRouter() {
  const navigateToHome = () => {
    appNavigate('P_8_C_1');
  };

  return {
    navigateToHome,
  };
}