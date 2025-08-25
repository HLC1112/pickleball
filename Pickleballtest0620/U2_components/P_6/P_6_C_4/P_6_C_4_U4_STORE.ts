// U2_components/P_6/P_6_C_4/U4_STORE.ts
import { Device } from './P_6_C_4_STATE';

const bluetoothStore: Record<string, { mac: string | null }> = {
    'ROC1': { mac: null },
    'ROC2': { mac: null },
};

export function useStore() {
  const connectDevices = (devices: Device[]) => {
    console.log(`Connecting devices in bluetoothStore:`, devices);
    devices.forEach((device, index) => {
        if (index === 0) {
            bluetoothStore['ROC1'].mac = device.mac;
        } else if (index === 1) {
            bluetoothStore['ROC2'].mac = device.mac;
        }
    });
  };

  return {
    connectDevices,
  };
}