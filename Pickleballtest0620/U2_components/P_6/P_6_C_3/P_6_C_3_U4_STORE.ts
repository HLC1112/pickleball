// U2_components/P_6/P_6_C_3/U4_STORE.ts
import { Device } from './P_6_C_3_STATE';

const bluetoothStore = {
    nearbyDevicesList: [
        { name: 'ROC-A', mac: '00:1A:7D:DA:71:14' },
        { name: 'ROC-B', mac: '00:1A:7D:DA:71:15' },
        { name: 'ROC-C', mac: '00:1A:7D:DA:71:16' },
    ]
};

export function useStore() {
  const getNearbyDevices = (): Device[] => {
    console.log('Reading nearbyDevicesList from bluetoothStore');
    return bluetoothStore.nearbyDevicesList;
  };

  return {
    getNearbyDevices,
  };
}