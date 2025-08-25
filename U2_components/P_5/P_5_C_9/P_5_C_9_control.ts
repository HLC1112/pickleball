// ===================================================================
// FILE: src/U2_components/P_5/P_5_C_9/P_5_C_9_control.ts (修复 isSaving 管理)
// ===================================================================
import { reactive, computed, watchEffect } from 'vue';
import type { IProps, Emits } from './P_5_C_9_STATE';

export function useControl(props: IProps, emit: Emits) {
  const isSaving = computed(() => !!props.isSaving);

  const state = reactive({
    isSaving: false,
  });

  // 保证 state.isSaving 始终为普通 boolean，便于样式与禁用态使用
  watchEffect(() => {
    state.isSaving = isSaving.value;
  });

  const handleClick = () => {
    if (state.isSaving) return;
    emit('save_user_settings');
  };

  return {
    state,
    handleClick,
  };
}
