// U2_components/P_8/P_8_C_1/P_8_C_1_U4_STORE.ts
const userStore = {
    userId: 'user-123',
    token: 'xyz-abc-123',
};

export function useStore() {
  const getUserId = (): string => {
      return userStore.userId;
  };
  
  const clearUserData = () => {
    console.log('Clearing all fields from userStore');
    userStore.userId = '';
    userStore.token = '';
  };

  return {
    getUserId,
    clearUserData,
  };
}