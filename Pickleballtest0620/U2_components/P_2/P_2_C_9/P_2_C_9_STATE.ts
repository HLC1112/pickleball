import { ref, computed } from 'vue';
import { useButton } from './P_2_C_9_util';

export function useComponentState(props: any) {
    const isLoading = ref(props.loading || false);

    const { _disabled } = useButton(props, () => {});

    const isDisabled = computed(() => _disabled.value || isLoading.value);

    return {
        isLoading,
        isDisabled,
    };
}