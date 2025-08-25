// import { useFocusController } from './P_2_C_6_util';
// import { useFormItem } from './P_2_C_6_util';
// import { useAttrs } from './P_2_C_6_util';
// import { useCursor } from './P_2_C_6_util';
// import { useComposition } from './P_2_C_6_util';

// export function useComponentControl(props: any, emit: any, _ref: any) {
//     const { isFocused, handleFocus, handleBlur } = useFocusController(_ref);
//     const { elForm, elFormItem } = useFormItem();
//     const attrs = useAttrs();
//     const [recordCursor, setCursor] = useCursor(_ref);
//     const { onCompositionStart, onCompositionUpdate, onCompositionEnd } = useComposition({ emit });

//     const handleInput = (event: Event) => {
//         recordCursor();
//         emit('update:modelValue', (event.target as HTMLInputElement).value);
//     };

//     const handleChange = (event: Event) => {
//         emit('change', (event.target as HTMLInputElement).value);
//     };

//     const handleClear = () => {
//         emit('update:modelValue', '');
//         emit('change', '');
//         emit('clear');
//     };

//     const blur = () => _ref.value?.blur();
//     const focus = () => _ref.value?.focus();

//     return {
//         isFocused,
//         handleFocus,
//         handleBlur,
//         handleInput,
//         handleChange,
//         handleClear,
//         blur,
//         focus,
//         onCompositionStart,
//         onCompositionUpdate,
//         onCompositionEnd
//     };
// }