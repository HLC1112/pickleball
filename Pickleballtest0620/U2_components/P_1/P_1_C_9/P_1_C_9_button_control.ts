// import { ref } from 'vue';

// export function useInputControl(emit: Function) {
//     const isFocused = ref(false);

//     const handleFocus = (event: FocusEvent) => {
//         isFocused.value = true;
//         emit('focus', event);
//     };

//     const handleBlur = (event: FocusEvent) => {
//         isFocused.value = false;
//         emit('blur', event);
//     };
    
//     const handleInput = (event: Event) => {
//         const target = event.target as HTMLInputElement;
//         emit('update:modelValue', target.value);
//         emit('input', target.value);
//     };

//     const handleChange = (event: Event) => {
//         const target = event.target as HTMLInputElement;
//         emit('change', target.value);
//     };
    
//     return {
//         isFocused,
//         handleFocus,
//         handleBlur,
//         handleInput,
//         handleChange,
//     }
// }