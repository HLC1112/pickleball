// U2_components/P_5/P_5_C_2/P_5_C_2_U4_STORE.ts
// Mock store for settingStore
const settingStore = {
  playTo: 11,
};

export function useStore() {
  const updatePlayTo = (score: number) => {
    console.log(`Updating settingStore.playTo to: ${score}`);
    settingStore.playTo = score;
  };

  return {
    updatePlayTo,
  };
}