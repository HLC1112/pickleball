// U2_components/P_8/P_8_C_1/P_8_C_1_U3_API.ts
interface DeleteResponse {
    status: 'success' | 'failure';
    reason?: string;
}

export function useApi() {
  const deleteAccount = async (userId: string): Promise<DeleteResponse> => {
    console.log(`Calling deleteAccount API at /account/delete for user: ${userId}`);
    return new Promise(resolve => {
        setTimeout(() => {
            resolve({ status: 'success' });
        }, 500);
    });
  };

  return {
    deleteAccount,
  };
}