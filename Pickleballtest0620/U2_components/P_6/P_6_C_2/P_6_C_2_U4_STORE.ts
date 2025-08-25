// U2_components/P_6/P_6_C_2/U4_STORE.ts
// Mock bluetoothStore
const bluetoothStore: Record<string, { mac: string | null }> = {
    'ROC1': { mac: '12:34:56:78:9A:BC' },
    'ROC2': { mac: 'DE:F0:12:34:56:78' },
};

export function useStore() {
  const getDeviceMac = (deviceId: string): string | null => {
    console.log(`Reading MAC for ${deviceId} from bluetoothStore`);
    return bluetoothStore[deviceId]?.mac || null;
  };

  const forgetDevice = (deviceId: string) => {
    console.log(`Forgetting device ${deviceId} in bluetoothStore`);
    if(bluetoothStore[deviceId]) {
        bluetoothStore[deviceId].mac = null;
    }
  };

  return {
    getDeviceMac,
    forgetDevice,
  };
}