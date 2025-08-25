// ===================================================================
// FILE: src/U2_components/P_5/P_5_C_7/P_5_C_7_control.ts (已修改)
// ===================================================================
import { computed } from 'vue';
import { IProps } from './P_5_C_7_STATE';

export function useControl(props: IProps, emit: any) {
    // [REFACTOR] 移除所有 state, onMounted, watch, api/store/domain 调用

    const options = computed(() => props.question.answers.map(a => a.answerCode));

    const currentIndex = computed(() => {
        const idx = options.value.indexOf(String(props.currentValue));
        return idx === -1 ? 0 : idx;
    });

    const displayValue = computed(() => {
        return props.question.answers[currentIndex.value]?.answerPrompt || props.currentValue;
    });

    const updateValue = (newIndex: number) => {
        if (newIndex >= 0 && newIndex < options.value.length) {
            emit('update:currentValue', options.value[newIndex]);
        }
    };

    const increase = () => {
        const nextIndex = (currentIndex.value + 1) % options.value.length;
        updateValue(nextIndex);
    };

    const decrease = () => {
        const prevIndex = (currentIndex.value - 1 + options.value.length) % options.value.length;
        updateValue(prevIndex);
    };

    return {
        state: { // 为模板提供一个响应式对象
            displayValue: displayValue
        },
        increase,
        decrease,
    };
}