// import { computed } from 'vue';
// import { useNamespace } from './P_2_C_4_util';

// export function useInputUI(props: any, isFocused: any, disabled: any) {
//     const ns = useNamespace('input');

//     const containerKls = computed(() => [
//         ns.b(),
//         ns.m(props.type),
//         ns.m(props.size),
//         ns.is('disabled', disabled.value),
//         ns.is('focus', isFocused.value),
//         {
//             [ns.b('group')]: props.prepend || props.append,
//             [ns.bm('group', 'append')]: props.append,
//             [ns.bm('group', 'prepend')]: props.prepend,
//         },
//     ]);
    
//     return {
//         containerKls,
//     };
// }