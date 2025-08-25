// U2_components/P_5/P_5_C_9/P_5_C_9_U5_router.ts
import { appNavigate } from '../../../U5_router/U5_router';

export function useRouter() {
  const navigateToPage = () => {
    appNavigate('P_5_C_9');
  };

  return {
    navigateToPage,
  };
}