// U2_components/P_6/P_6_C_5/P_6_C_5_U5_router.ts
import { appNavigate } from '../../../U5_router/U5_router';

export function useRouter() {
  const goBack = () => {
    // Assuming 'P_6_C_5' is mapped to 'GO_BACK' in the navigationMap
    // as per the pattern established.
    appNavigate('P_6_C_5');
  };

  return {
    goBack,
  };
}