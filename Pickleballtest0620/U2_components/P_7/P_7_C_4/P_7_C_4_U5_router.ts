// U2_components/P_7/P_7_C_4/P_7_C_4_U5_router.ts
import { appNavigate } from '../../../U5_router/U5_router';

export function useRouter() {
  const navigateToHome = () => {
    appNavigate('P_7_C_4');
  };

  return {
    navigateToHome,
  };
}