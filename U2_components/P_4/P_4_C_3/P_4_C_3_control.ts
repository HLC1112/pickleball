// ===================================================================
// FILE: U2_components/P_4/P_4_C_3/P_4_C_3_control.ts
// 职责: 响应用户点击，调用API获取问题，并通过emit将结果传递给父组件
// ===================================================================
import { ref } from 'vue';
import type { Emits } from './P_4_C_3_STATE';
import { useRestartQuestionsApi } from './P_4_C_3_U3_API';

export function useControl(emit: Emits) {
  const isLoading = ref(false);
  const { getQuestions } = useRestartQuestionsApi();

  const handleClick = async () => {
    if (isLoading.value) return;

    // 可选：通知父级“按钮被点了”
    emit('onClick');

    isLoading.value = true;
    try {
      console.log("[P_4_C_3_control] User initiated 'Restart Game' action. Fetching questions...");
      const questions = await getQuestions();

      // 把问题数组向上抛给 P_4.vue
      emit('questions-loaded', questions);
    } catch (error) {
      console.error("[P_4_C_3_control] Error fetching restart questions:", error);
      uni.showToast({
        title: 'Failed to load restart options. Please try again.',
        icon: 'none',
        duration: 2000
      });
    } finally {
      isLoading.value = false;
    }
  };

  return {
    isLoading,
    handleClick,
  };
}
