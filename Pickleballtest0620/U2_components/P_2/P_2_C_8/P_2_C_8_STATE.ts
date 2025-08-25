// U2_components/P_2/P_2_C_8/P_2_C_8_STATE.ts
import { computed } from 'vue';
import { IProps } from './P_2_C_8_U9_DOMAIN';

export function useComponentState(props: IProps, emit: (event: 'update:modelValue', ...args: any[]) => void) {

    const model = computed({
        get() {
            return props.modelValue;
        },
        set(val) {
            emit('update:modelValue', val);
        }
    });

    const isDisabled = computed(() => props.disabled);
    const inputId = computed(() => props.id || 'p_2_c_8_checkbox');

    return { 
        model,
        isDisabled,
        inputId,
    };
}