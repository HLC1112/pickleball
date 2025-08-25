// ===================================================================
// FILE: src/U2_components/P_5/P_5_control.ts
// 作用：设置页（P_5）的控制器逻辑：拉数据、建模、保存 + 本地持久化
// 变更：
//  - 加载 Allsettings 成功后，toast 显示 resp.message
//  - 提交 /UI/Answers 成功或失败后，toast 显示后端 message/错误
//  - 其余逻辑保持不变（默认值取 isDefault/fullAnswer，去掉占位题等）
// ===================================================================
import { reactive, computed, onMounted } from 'vue';
import { getAllSettingsQuestions, postSettingAnswers } from '@/U3_api/UI_api';
import { useSettingStore } from '@/U4_stores/Y_5';
import type { QuestionDTO, QuestionAnswerPayload, PostAnswersRequestPayload } from '@/U13_dto/UI_DTO';
import { appNavigate } from '@/U5_router/U5_router';

type AnswerModel = Record<number, string>; // key: qid, value: answerCode

function normalizeYesNo(v: unknown): 'y' | 'n' {
  const s = String(v ?? '').toLowerCase();
  return s === 'y' ? 'y' : 'n';
}

/** isDefault/fullAnswer 优先级：fullAnswer（若合法且在 answers 里） > isDefault==='y' 的项 > answers[0] */
function pickInitialAnswerCode_isDefaultAware(q: QuestionDTO): string {
  const answers = Array.isArray(q.answers) ? q.answers : [];
  if (answers.length === 0) return '';

  // 1) fullAnswer（如果存在且合法）
  if (q.fullAnswer != null ) {
    const fa = String(q.fullAnswer);
    const hit = answers.find(a => String(a.answerCode) === fa);
    if (hit) return hit.answerCode;
  }

  // 2) isDefault === 'y'
  const def = answers.find(a => String(a.isDefault || '').toLowerCase() === 'y');
  if (def) return def.answerCode;

  // 3) 兜底：yes/no 题目默认取 'n'（若存在），否则第一项
  if (q.qType === 'yesno') {
    const noOpt = answers.find(a => String(a.answerCode).toLowerCase() === 'n');
    if (noOpt) return noOpt.answerCode;
  }
  return answers[0].answerCode;
}

export function useSettingsControl() {
  const settingStore = useSettingStore();

  const state = reactive({
    loading: true,
    saving: false,
    title: 'AllSettings Page',
    questions: [] as QuestionDTO[],
    model: {} as AnswerModel, // qid -> answerCode
    saveButtonText: 'Save',
  });

  const orderedQuestions = computed(() => {
    const arr = state.questions.slice();
    arr.sort((a, b) => {
      // 置顶策略：qCode === 'ScoreFormat' 的优先级最高
      const aTop = a.qCode === 'ScoreFormat' ? 0 : 1;
      const bTop = b.qCode === 'ScoreFormat' ? 0 : 1;
      if (aTop !== bTop) return aTop - bTop;
      // 其余按后端给的顺序：sortOrder -> qid
      return (a.sortOrder - b.sortOrder) || (a.qid - b.qid);
    });
    return arr;
  });

  onMounted(async () => {
    state.loading = true;
    try {
      const resp = await getAllSettingsQuestions();

      state.title = resp.qsTitle || 'AllSettings Page';
      state.saveButtonText = resp.mainButtonText || 'Save';

      const qs = Array.isArray(resp.questions) ? resp.questions : [];
      // 过滤掉占位题（如 LinkDink1 只有空答案）
      const validQs = qs.filter(q => Array.isArray(q.answers) && q.answers.some(a => a && a.answerCode != null && a.answerPrompt != null));
      state.questions = validQs;

      const m: AnswerModel = {};
      validQs.forEach(q => { m[q.qid] = pickInitialAnswerCode_isDefaultAware(q); });
      state.model = m;

      console.log('[P_5_control] Loaded Allsettings questions:', validQs);
      console.log('[P_5_control] Initial model (qid->answerCode from isDefault/fullAnswer):', m);
    } catch (e) {
      console.error('[P_5_control] load Allsettings failed:', e);

    } finally {
      state.loading = false;
    }
  });

  async function handleSubmit() {
    if (state.saving) return;
    state.saving = true;
    try {
      // 1) 组装提交给后端的 payload
      const answers: QuestionAnswerPayload[] = [];
      // 同时构造一个 { [qCode]: answerCode } 的字典，用于本地持久化
      const codeMap: Record<string, string> = {};

      for (const q of orderedQuestions.value) {
        // 占位无效题：跳过
        if (!Array.isArray(q.answers) || q.answers.length === 0 || q.answers.every(a => a.answerCode == null || a.answerPrompt == null)) {
          console.log('[P_5_control] Skip invalid or placeholder question:', { qid: q.qid, qCode: q.qCode, pickedCode: state.model[q.qid] });
          continue;
        }

        const picked = String(state.model[q.qid] ?? '');
        const chosen = q.answers.find(a => String(a.answerCode) === picked)
          ?? q.answers[0];

        if (!chosen) continue;

        answers.push({
          questionID: q.qid,
          answerID: chosen.answerID,
          answer: chosen.answerCode,
        });

        // 本地映射：qCode -> answerCode（如 Playto:'7', ChangeEnds:'n'）
        codeMap[q.qCode] = q.qType === 'yesno' ? normalizeYesNo(chosen.answerCode) : String(chosen.answerCode);
      }

      const payload: PostAnswersRequestPayload = {
        questionSetCode: 'Allsettings',
        questionAnswers: answers,
      };

      console.log('[P_5_control] Submitting with current model:', state.model);
      console.log('[P_5_control] About to POST /UI/Answers payload:', payload);

      const postResp = await postSettingAnswers(payload);

      console.log('[P_5_control] POST /UI/Answers success. message =', (postResp as any)?.message);

      // 2) 将结果写入本地 Pinia（useStorage 持久化）
      console.log('[P_5_control] Writing to settingStore.updateFromDynamicSettings with codeMap:', codeMap);
      settingStore.updateFromDynamicSettings(codeMap);

      // 3) 稍等后跳转（让 toast 有时间显示）
      setTimeout(() => {
        console.log('[P_5_control] Navigating to Game Page (P_5_C_9)...');
        appNavigate('P_5_C_9');
      }, 600);

    } catch (e) {
      console.error('[P_5_control] save Allsettings failed:', e);

    } finally {
      state.saving = false;
    }
  }

  return {
    state,
    orderedQuestions,
    handleSubmit,
  };
}
