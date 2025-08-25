import { ref, watch } from 'vue';
import type { Emits, UserAnswers, RestartModalProps } from './P_4_C_22_STATE';
import type { AnswerDTO, QuestionDTO } from '@/U13_dto/UI_DTO';
import { useStartNewGameApi } from './P_4_C_22_U3_API';
import { useP_7_store_3Store } from '@/U4_stores/Y_7';

/** 将各种 isDefault 写法标准化为布尔值 */
function isDefaultFlag(v: unknown): boolean {
  if (v == null) return false;
  const s = String(v).trim().toLowerCase();
  return s === 'y' || s === 'yes' || s === 'true' || s === '1' || s === 't';
}

/** 从 question 的 answers 中取出 yes/no 两个答案（按 answerCode 判断，不区分大小写） */
function pickYesNoPair(q: QuestionDTO): { yes?: AnswerDTO; no?: AnswerDTO } {
  const yes = q.answers.find(a => (a.answerCode ?? '').toString().trim().toLowerCase().startsWith('y'));
  const no  = q.answers.find(a => (a.answerCode ?? '').toString().trim().toLowerCase().startsWith('n'));
  // 兜底：如果后端没有明确 y/n，就拿前两个
  if (!yes || !no) {
    const [a, b] = q.answers;
    return { yes: yes ?? a, no: no ?? b };
  }
  return { yes, no };
}

/** 将任意 answerCode 映射为 'Y' or 'N'（以 Y 开头即视为 Y） */
function toYN(code?: string): 'Y' | 'N' {
  return ((code ?? 'N').trim().toUpperCase().startsWith('Y')) ? 'Y' : 'N';
}

export function useControl(props: RestartModalProps, emit: Emits) {
  const userAnswers = ref<UserAnswers>({});
  const isLoading = ref(false);
  const { startNewGame } = useStartNewGameApi();
  const gameStore = useP_7_store_3Store();

  /** 根据服务端默认值初始化每个问题的答案（answerCode 原样存入） */
  watch(
    () => props.questions,
    (newQuestions) => {
      const initial: UserAnswers = {};
      if (Array.isArray(newQuestions)) {
        newQuestions.forEach((q) => {
          const def = q.answers.find(a => isDefaultFlag(a.isDefault));
          const fallback = q.answers[0];
          initial[q.qCode] = (def ?? fallback)?.answerCode ?? '';
        });
      }
      userAnswers.value = initial;
    },
    { immediate: true, deep: true }
  );

  const updateAnswer = (questionCode: string, answerCode: string) => {
    userAnswers.value[questionCode] = answerCode;
  };

  const handleSubmit = async () => {
    if (isLoading.value) return;
    isLoading.value = true;

    try {
      console.log('[RestartModal] Submit with answers(answerCode):', userAnswers.value);

      // 构造请求体：对 yes/no 两项做 Y/N 映射（其余类型若后续扩展，可在此按需转换）
      const requestDto = {
        currentGameID: gameStore.gameID || 0,
        // 与后端字段对齐：CloseCurGame / RedoPosition
        closeCurrent: toYN(userAnswers.value['CloseCurGame']),
        redoPosition: toYN(userAnswers.value['RedoPosition']),
      };

      const response = await startNewGame(requestDto);

      if (response && (response as any).gameID) {
        console.log('[RestartModal] New game started OK:', response);
        gameStore.initializeNewGame(response as any);
        emit('submit', { ...userAnswers.value });
        emit('update:isVisible', false);
        emit('close');

        // 若后端带 message，则 toast 告知（兼容你们返回结构）
        const msg = (response as any).message || 'Restarted';
        if (msg) {
          uni.showToast({ title: msg, icon: 'none', duration: 1600 });
        }
      } else {
        console.error('[RestartModal] Invalid response:', response);
        uni.showToast({
          title: 'Failed to start new game. Please try again.',
          icon: 'none',
          duration: 2000,
        });
      }
    } catch (error) {
      console.error('[RestartModal] Error submitting restart options:', error);
      uni.showToast({
        title: 'An error occurred. Please check your connection and try again.',
        icon: 'none',
        duration: 2000,
      });
    } finally {
      isLoading.value = false;
    }
  };

  // 统一的关闭逻辑
  const handleClose = () => {
    emit('update:isVisible', false);
    emit('close');
  };

  // 遮罩层点击（弹窗外部）关闭
  const handleOverlayClick = () => {
    handleClose();
  };

  return {
    userAnswers,
    isLoading,
    updateAnswer,
    handleSubmit,
    handleClose,
    handleOverlayClick,
    getYesNoPair: (q: QuestionDTO) => pickYesNoPair(q),
  };
}
