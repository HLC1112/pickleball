// ===================================================================
// FILE: src/U2_components/P_5/P_5_C_3/P_5_C_3_control.ts (已修改)
// ===================================================================
import { computed } from 'vue';
import { IProps } from './P_5_C_3_STATE';

export function useControl(props: IProps, emit: any) {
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
        state: { // control不再管理内部state，但为vue模板提供一个空对象
            currentValue: displayValue 
        },
        increase,
        decrease,
    };
}