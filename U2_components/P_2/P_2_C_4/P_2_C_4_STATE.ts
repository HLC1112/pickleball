// import { ref, computed, watch } from 'vue';

// export function useComponentState(props: any) {
//     const emailValue = ref(props.value || '');
//     const errorMsg = ref('');

//     watch(() => props.value, (newValue) => {
//         emailValue.value = newValue;
//     });
    
//     watch(() => props.error, (isError) => {
//         if (isError) {
//             errorMsg.value = '*Email erro or already exists';
//         } else {
//             errorMsg.value = '';
//         }
//     });

//     return {
//         emailValue,
//         errorMsg,
//     };
// }