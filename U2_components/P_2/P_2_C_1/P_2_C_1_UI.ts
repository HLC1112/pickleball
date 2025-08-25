import { useButtonCustomStyle } from './P_2_C_1_util';
import { computed } from 'vue';
import type { ButtonProps } from './types';

export function useButtonUI(props: ButtonProps) {
    const customStyle = useButtonCustomStyle(props);

    const buttonStyle = computed(() => {
        return customStyle.value;
    });

    return {
        buttonStyle,
    };
}