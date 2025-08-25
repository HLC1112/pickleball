// U2_components/P_7/P_7_C_4/P_7_C_4_U4_STORE.ts
// Mock userSettingsStore
const userSettingsStore = {
    skipOrderIdScreen: false,
};

export function useStore() {
  const setSkipPermanently = () => {
    console.log('Setting skipOrderIdScreen to true in userSettingsStore');
    userSettingsStore.skipOrderIdScreen = true;
  };
  return { setSkipPermanently };
}