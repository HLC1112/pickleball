// U2_components/P_5/P_5_C_4/P_5_C_4_U5_router.ts
import { appNavigate } from '../../../U5_router/U5_router';

export function useRouter() {
  const navigateTo = (pageId: string) => {
    appNavigate(pageId);
  };

  return {
    navigateTo,
  };
}