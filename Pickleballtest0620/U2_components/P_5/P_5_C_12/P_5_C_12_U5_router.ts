// U2_components/P_5/P_5_C_12/P_5_C_12_U5_router.ts
import { appNavigate } from '../../../U5_router/U5_router';

export function useRouter() {
  const navigateTo = (pageId: string) => {
    appNavigate(pageId);
  };

  return {
    navigateTo,
  };
}