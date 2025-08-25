import { useUserStore } from '../../../U4_stores/Y_1';

export function useUserStoreActions() {
    const userStore = useUserStore();

    const setUserData = (userData: { authToken: string; userId: string; userName: string }) => {
        userStore.authToken = userData.authToken;
        userStore.userId = userData.userId;
        userStore.userName = userData.userName;
    };

    return {
        setUserData,
    };
}