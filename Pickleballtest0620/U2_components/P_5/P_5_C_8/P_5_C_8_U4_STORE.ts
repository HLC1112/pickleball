// U2_components/P_5/P_5_C_8/P_5_C_8_U4_STORE.ts
const settingStore = {
  funTimeId: '123456',
};

export function useStore() {
  const getFunTimeId = (): string => {
    console.log(`Reading settingStore.funTimeId`);
    return settingStore.funTimeId;
  };

  return {
    getFunTimeId,
  };
}