// ===================================================================
// FILE: src/U2_components/P_5/P_5_C_2/P_5_C_2_control.ts (已修改)
// 修复：组件模板使用的是 `displayValue`，原控制器未返回该变量，导致运行时未定义
// 同时维持“哑组件”模式：仅通过 emit 回传 answerCode
// ===================================================================
import { computed } from 'vue';
import { IProps } from './P_5_C_2_STATE';

export function useControl(props: IProps, emit: any) {
  // 从 props.question.answers 计算所有 answerCode
  const options = computed(() => props.question.answers.map(a => a.answerCode));

  // 当前值在 options 中的索引
  const currentIndex = computed(() => {
    const idx = options.value.indexOf(String(props.currentValue));
    return idx === -1 ? 0 : idx;
  });

  // 给用户显示的文本
  const displayValue = computed(() => {
    return props.question.answers[currentIndex.value]?.answerPrompt || (props.currentValue as any);
  });

  // 发出更新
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
    displayValue, increase, decrease// ★ 供模板直接使用
  };
}
