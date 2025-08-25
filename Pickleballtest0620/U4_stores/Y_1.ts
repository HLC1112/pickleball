import { defineStore } from 'pinia';

export const useUserStore = defineStore(
  'user',

  {
    state: () => ({
      authToken: null as string | null, 
      userId: null as string | null,    
      userName: null as string | null, 
    }),

    getters: {
      isLoggedIn: (state): boolean => !!state.authToken,
    },

    actions: {
      setUserData(userData: { authToken: string; userId: string; userName: string }) {
        this.authToken = userData.authToken;
        this.userId = userData.userId;
        this.userName = userData.userName;
      },

      logout() {
        this.authToken = null;
        this.userId = null;
        this.userName = null;
      },
    },
  }
);