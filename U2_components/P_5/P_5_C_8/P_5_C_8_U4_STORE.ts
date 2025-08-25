// U2_components/P_5/P_5_C_8/P_5_C_8_U4_STORE.ts
import { useSettingStore } from '../../../U4_stores/Y_5';

export function useStore() {
  const settingStore = useSettingStore();

  const getFunTimeId = (): string => {
    // 直接读取真实的持久化值
    return String(settingStore.funTimeId || '');
  };

  return {
    getFunTimeId,
  };
}
