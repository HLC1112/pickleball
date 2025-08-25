// ===================================================================
// FILE: src/U2_components/P_5/P_5_C_5/P_5_C_5_control.ts (已修改)
// 职责: [REFACTOR] 移除所有副作用，变为纯粹的、由Props驱动的UI逻辑。
// ===================================================================
import { computed } from 'vue';
import { IProps } from './P_5_C_5_STATE';

export function useControl(props: IProps, emit: any) {
    // [REFACTOR] 移除所有 state, onMounted, watch, api/store/domain 调用

    // 从 props.question.answers 中计算出所有可选的 answerCode
    const options = computed(() => props.question.answers.map(a => a.answerCode));

    // 计算当前 modelValue 在 options 数组中的索引
    const currentIndex = computed(() => {
        const idx = options.value.indexOf(String(props.currentValue));
        return idx === -1 ? 0 : idx;
    });

    // 计算当前应该显示给用户的文本 (answerPrompt)
    const displayValue = computed(() => {
        return props.question.answers[currentIndex.value]?.answerPrompt || props.currentValue;
    });

    // 更新值，emit 出新的 answerCode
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
            currentValue: displayValue
        },
        increase,
        decrease,
    };
}