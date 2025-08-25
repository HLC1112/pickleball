import { ref, readonly } from 'vue';

const batteryLevel = ref(100);

export function useStore() {
  return {
    batteryLevel: readonly(batteryLevel),
  };
}