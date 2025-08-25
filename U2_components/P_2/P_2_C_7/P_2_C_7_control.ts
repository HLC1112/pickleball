import { useFormItem } from './P_2_C_7_util';

export function useComponentControl(props: any, emit: any) {
    const { formItem } = useFormItem();

    const handleInput = (event: Event) => {
        const value = (event.target as HTMLInputElement).value;
        emit('update:modelValue', value);
    };

    const handleBlur = (event: FocusEvent) => {
        emit('blur', event);
        if (formItem?.validate) {
            formItem.validate('blur');
        }
    };

    return {
        handleInput,
        handleBlur,
    };
}