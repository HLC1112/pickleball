// import { ref, computed } from 'vue';
// import { useFormDisabled, useFormSize } from './P_2_C_3_util';

// export function useComponentState(props: any, isFocused: any) {
//     const disabled = useFormDisabled();
//     const size = useFormSize();
//     const modelValue = ref(props.modelValue || '');

//     const isPasswordVisible = ref(false);

//     const needStatusIcon = computed(() => props.validateEvent && props.statusIcon);

//     const showClear = computed(
//         () =>
//             props.clearable &&
//             !disabled.value &&
//             !props.readonly &&
//             modelValue.value &&
//             (isFocused.value || props.hovering)
//     );

//     const togglePasswordVisible = () => {
//         isPasswordVisible.value = !isPasswordVisible.value;
//     };
    
//     return {
//         disabled,
//         size,
//         modelValue,
//         isPasswordVisible,
//         needStatusIcon,
//         showClear,
//         togglePasswordVisible
//     };
// }