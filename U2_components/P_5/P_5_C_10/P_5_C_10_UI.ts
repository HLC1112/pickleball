// U2_components/P_5/P_5_C_10/P_5_C_10_UI.ts
import { reactive, computed, CSSProperties } from 'vue';
import { IState } from './P_5_C_10_STATE';

export function useUi(state: IState) {
  const ui = reactive({
    // 只保留交互相关；视觉都在组件 scoped CSS & 页面 :deep 覆盖
    buttonStyle: computed((): CSSProperties => ({
      opacity: state.isLoading ? 0.6 : 1,
      cursor: state.isLoading ? ('not-allowed' as any) : ('pointer' as any),
    })),
  });

  return { ui };
}
