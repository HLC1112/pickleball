// U2_components/P_2/P_2_C_10/P_2_C_10_U5_router.ts
import { appNavigate } from '../../../U5_router/U5_router';

export function useRouter() {
  const navigateTo = (pageId: string) => {
    appNavigate(pageId);
  };
  return { navigateTo };
}