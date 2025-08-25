import { computed } from 'vue';
import { useButton } from './P_2_C_1_util';

export function useComponentState(props: any, emit: any) {
    const {
        _ref,
        _size,
        _type,
        _disabled,
        shouldAddSpace,
    } = useButton(props, emit);

    const buttonSize = computed(() => _size.value);
    const buttonDisabled = computed(() => _disabled.value);

    return {
        buttonRef: _ref,
        buttonSize,
        buttonDisabled,
        shouldAddSpace,
    };
}