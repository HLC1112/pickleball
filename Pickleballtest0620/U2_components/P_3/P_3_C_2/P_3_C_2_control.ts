// U2_components/P_3/P_3_C_4/P_3_C_2_control.ts
import { ref, watch, onMounted, computed } from 'vue';
import type { Props } from './P_3_C_2_STATE';

export function useControl(props: Props, emit: (event: 'listen_bluetooth_signal') => void) {
  const connectionState = ref('Disconnected');
  const deviceName = ref('');

  watch(() => props.deviceStatus, (newStatus) => {
    connectionState.value = newStatus || 'Disconnected';
  }, { immediate: true });
  const cardImage = computed(() => {
    const isConnected = connectionState.value.toLowerCase() === 'connected';
    const imageName = isConnected ? 'P_3_E_3_connected.png' : 'P_3_E_3.png';
    return `/static/images/${imageName}`;
  });
  
  const handleBluetoothSignal = () => {
    console.log(`Listening for signals for ${props.teamName}`);
    emit('listen_bluetooth_signal');
  };

  onMounted(() => {
      handleBluetoothSignal();
  });
  return {
    connectionState,
    deviceName,
    cardImage,          
    teamName: props.teamName, 
  };
}