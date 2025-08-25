import { ref, computed, watch } from 'vue';

export function useComponentState(props: any) {
    const confirmPasswordValue = ref(props.modelValue || '');

    watch(() => props.modelValue, (newValue) => {
        confirmPasswordValue.value = newValue;
    });

    const isMatch = computed(() => {
        if (!confirmPasswordValue.value || !props.passwordToMatch) {
            return true;
        }
        return confirmPasswordValue.value === props.passwordToMatch;
    });

    return {
        confirmPasswordValue,
        isMatch,
    };
}