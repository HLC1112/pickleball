// U2_components/P_5/P_5_C_10/P_5_C_10_U4_STORE.ts
// Mock userStore for session data
const userStore = {
    userId: 'user-123',
    token: 'xyz-abc-123',
    lastLogin: '2025-06-16T22:12:26.000Z',
};

export function useStore() {
  const clearUserSession = () => {
    console.log('Clearing user session data from userStore');
    userStore.userId = '';
    userStore.token = '';
    userStore.lastLogin = '';
  };

  return {
    clearUserSession,
  };
}