// U2_components/P_7/P_7_C_2/P_7_C_2_control.ts
import { reactive, computed } from 'vue';
import { IProps, initialState, IState } from './P_7_C_2_STATE';
import { useApi } from './P_7_C_2_U3_API';
import { useRouter } from './P_7_C_2_U5_router';

export function useControl(props: IProps, emit: any) {
  const state: IState = reactive(initialState);
  const { submitOrderId } = useApi();
  const { navigateToHome } = useRouter();
  
  const isDisabled = computed(() => !props.orderId || state.isSubmitting);

  const handleClick = async () => {
    if (isDisabled.value) return;

    state.isSubmitting = true;
    try {
      const response = await submitOrderId(props.orderId);
      if (response.success) {
        emit('submit_order_id', props.orderId);
        navigateToHome();
      } else {
        console.error('Submission failed:', response.error);
      }
    } catch(e) {
      console.error('Error submitting Order ID:', e);
    } finally {
      state.isSubmitting = false;
    }
  };

  return {
    state,
    isDisabled,
    handleClick,
  };
}