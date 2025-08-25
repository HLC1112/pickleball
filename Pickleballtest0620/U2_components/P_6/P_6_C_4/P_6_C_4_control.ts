// U2_components/P_6/P_6_C_4/P_6_C_4_control.ts
import { reactive, computed } from 'vue';
import { IProps, initialState, IState } from './P_6_C_4_STATE';
import { useStore } from './P_6_C_4_U4_STORE';

export function useControl(props: IProps, emit: any) {
  const state: IState = reactive(initialState);
  const { connectDevices } = useStore();

  const isDisabled = computed(() => {
    return state.isConnecting || !props.selectedDevices || props.selectedDevices.length === 0;
  });

  const handleClick = () => {
    if (isDisabled.value) return;

    if (props.onClick) {
        props.onClick();
    }

    state.isConnecting = true;
    try {
        connectDevices(props.selectedDevices);
        emit('connect_bluetooth_device', props.selectedDevices);
    } catch(error) {
        console.error("Failed to connect devices", error);
    } finally {
        state.isConnecting = false;
    }
  };

  return {
    state,
    handleClick,
    isDisabled,
  };
}