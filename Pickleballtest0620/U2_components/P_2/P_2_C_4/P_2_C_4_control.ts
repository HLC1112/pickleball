// import { useFocusController, useFormItem } from './P_2_C_4_util';

// export function useComponentControl(props: any, emit: any) {
//     const { handleFocus } = useFocusController();
//     const { formItem } = useFormItem();

//     const handleInput = (event: Event) => {
//         const value = (event.target as HTMLInputElement).value;
//         emit('update:modelValue', value);
//         emit('change', value);
//     };

//     const handleBlur = (event: FocusEvent) => {
//         emit('blur', event);
//         if (formItem?.validate) {
//             formItem.validate('blur');
//         }
//         emit('check_email_uniqueness', (event.target as HTMLInputElement).value);
//     };

//     return {
//         handleInput,
//         handleBlur,
//         handleFocus,
//     };
// }