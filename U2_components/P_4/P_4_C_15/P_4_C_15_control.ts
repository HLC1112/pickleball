import { computed } from 'vue';
import { useBatteryStore } from './P_4_C_15_U4_STORE';

export function useControl() {
  const { batteryLevel } = useBatteryStore();

  const progressStyle = computed(() => ({
    width: `${batteryLevel.value}%`,
  }));

  const batteryText = computed(() => `${batteryLevel.value}%`);

  return {
    progressStyle,
    batteryText,
  };
}