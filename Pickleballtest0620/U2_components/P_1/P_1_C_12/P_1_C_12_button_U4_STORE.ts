import { useUserStore } from '../../../U4_stores/Y_1';

interface UserData {
    authToken: string;
    userId: string;
    userName: string;
}

export function useUserStoreActions() {
    const userStore = useUserStore();

    const updateUser = (userData: UserData) => {
        userStore.authToken = userData.authToken;
        userStore.userId = userData.userId;
        userStore.userName = userData.userName;
    };

    return {
        updateUser,
    };
}