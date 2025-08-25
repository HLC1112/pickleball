// ===================================================================
// FILE: src/U2_components/P_5/P_5_C_4/P_5_C_4_control.ts (已修改)
// ===================================================================
import { reactive, watch, onMounted, computed } from 'vue';
import { IProps, IState, Selection } from './P_5_C_4_STATE';

function normalizeValue(value: Selection | boolean | string | undefined): Selection {
    if (typeof value === 'boolean') return value ? 'y' : 'n';
    if (typeof value === 'string') {
        const lower = value.toLowerCase();
        if (lower === 'y' || lower === 'yes') return 'y';
        if (lower === 'n' || lower === 'no') return 'n';
    }
    return 'n'; // Default
}

export function useControl(props: IProps, emit: any) {
  const state: IState = reactive({
    currentSelection: normalizeValue(props.currentValue)
  });

  const yesAnswerCode = computed(() => props.question.answers.find(a => a.answerPrompt.toLowerCase() === 'yes')?.answerCode || 'y');
  const noAnswerCode = computed(() => props.question.answers.find(a => a.answerPrompt.toLowerCase() === 'no')?.answerCode || 'n');

  const handleSelect = (selection: Selection) => {
    if (props.currentValue !== selection) {
      emit('update:currentValue', selection);
    }
  };

  watch(() => props.currentValue, (newValue) => {
    state.currentSelection = normalizeValue(newValue);
  });

  return {
    state,
    handleSelect,
    yesAnswerCode,
    noAnswerCode,
  };
}