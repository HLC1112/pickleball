// ===================================================================
// FILE: src/U2_components/P_5/P_5_C_6/P_5_C_6_control.ts (已修改)
// ===================================================================
import { reactive, watch, computed } from 'vue';
import { IProps, IState } from './P_5_C_6_STATE';

export function useControl(props: IProps, emit: any) {
    // [REFACTOR] 移除 onMounted, store 调用

    const isLockedComputed = computed(() => {
        if (typeof props.currentValue === 'boolean') return props.currentValue;
        return String(props.currentValue).toLowerCase() === 'y';
    });
    
    const state: IState = reactive({
        isLocked: isLockedComputed.value
    });

    watch(isLockedComputed, (newValue) => {
        state.isLocked = newValue;
    });

    const yesAnswerCode = computed(() => props.question.answers.find(a => a.answerPrompt.toLowerCase() === 'yes')?.answerCode || 'y');
    const noAnswerCode = computed(() => props.question.answers.find(a => a.answerPrompt.toLowerCase() === 'no')?.answerCode || 'n');

    const handleSelect = (value: boolean) => {
        const newAnswerCode = value ? yesAnswerCode.value : noAnswerCode.value;
        if (props.currentValue !== newAnswerCode) {
            emit('update:currentValue', newAnswerCode);
        }
    };

    return {
        state,
        handleSelect,
    };
}