// U2_components/P_5/P_5_C_9/P_5_C_9_U9_DOMAIN.ts
import { ISettings } from './P_5_C_9_U4_STORE';

export function useDomain() {
  const validateSettings = (settings: ISettings): boolean => {
    return settings.playTo > settings.winBy;
  };

  return {
    validateSettings,
  };
}