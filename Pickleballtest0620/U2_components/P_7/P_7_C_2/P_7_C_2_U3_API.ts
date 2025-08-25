// U2_components/P_7/P_7_C_2/P_7_C_2_U3_API.ts
export function useApi() {
  const submitOrderId = async (orderId: string) => {
    console.log(`Submitting Order ID: ${orderId}`);
    return new Promise<{success: boolean, error?: string}>(resolve => {
        setTimeout(() => {
            if (orderId && orderId.length > 3) {
                resolve({ success: true });
            } else {
                resolve({ success: false, error: 'Invalid Order ID' });
            }
        }, 500);
    });
  };
  return { submitOrderId };
}