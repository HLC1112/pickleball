// U2_components/P_5/P_5_C_9/P_5_C_9_U4_STORE.ts
export interface ISettings {
    userId: string;
    currentVoice: string;
    playTo: number;
    winBy: number;
    changeEnds: boolean;
    maskInputSeconds: number;
    lockRoc: boolean;
    batteryAlarmThreshold: number;
    funTimeId: string;
}

const settingStore: ISettings = {
    userId: 'user-123',
    currentVoice: 'Voice 1',
    playTo: 21,
    winBy: 2,
    changeEnds: false,
    maskInputSeconds: 3,
    lockRoc: true,
    batteryAlarmThreshold: 0.25,
    funTimeId: '123456'
};

export function useStore() {
  const getAllSettings = (): ISettings => {
    console.log('Reading all fields from settingStore');
    return { ...settingStore };
  };

  return {
    getAllSettings,
  };
}