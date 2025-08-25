// U2_components/P_6/P_6_C_4/P_6_C_4_U5_router.ts
import { appNavigate } from '../../../U5_router/U5_router';

export function useRouter() {
  const navigateTo = (pageId: string) => {
    appNavigate(pageId);
  };

  return {
    navigateTo,
  };
}