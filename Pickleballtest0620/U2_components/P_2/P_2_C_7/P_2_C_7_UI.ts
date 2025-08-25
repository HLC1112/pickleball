// import { computed } from 'vue';
// import { useNamespace } from './P_2_C_7_util';

// export function useInputUI(props: any, isMatch: any, disabled: any) {
//     const ns = useNamespace('input');

//     const inputKls = computed(() => [
//         ns.e('inner'),
//         ns.is('disabled', disabled.value),
//         { [ns.is('error')]: !isMatch.value && props.modelValue }
//     ]);
    
//     return {
//         inputKls,
//     };
// }