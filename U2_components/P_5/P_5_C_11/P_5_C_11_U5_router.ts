import { appNavigate } from '../../../U5_router/U5_router';

export function useRouter() {
  const navigateToPage = () => {
    appNavigate('P_5_C_11');
  };

  return {
    navigateToPage,
  };
}