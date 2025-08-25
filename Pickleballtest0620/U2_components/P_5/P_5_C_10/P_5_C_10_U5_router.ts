// U2_components/P_5/P_5_C_10/P_5_C_10_U5_router.ts
import { appNavigate } from '../../../U5_router/U5_router';

export function useRouter() {
  const navigateTo = (pageId: string) => {
    console.log(`Navigating to page: ${pageId}`);
    appNavigate(pageId);
  };

  return {
    navigateTo,
  };
}