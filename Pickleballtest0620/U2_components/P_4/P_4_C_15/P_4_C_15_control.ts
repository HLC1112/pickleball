import { computed, watch } from 'vue';
import type { Props, Emits } from './P_4_C_15_STATE';

export function useControl(props: Props, emit: Emits) {
  const progressStyle = computed(() => ({
    width: `${props.batteryLevel}%`,
  }));

  const batteryText = computed(() => `${props.batteryLevel}%`);

  watch(() => props.batteryLevel, (newLevel) => {
    emit('listen_device_battery', newLevel);
  });

  return {
    progressStyle,
    batteryText,

  };
}