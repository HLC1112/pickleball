// ===================================================================
// FILE: src/U13_dto/UI_DTO.ts
// 职责: 定义与通用UI元素（如动态问题）相关的API数据结构
// ===================================================================

/**
 * GET /v2/UI/Questions/Restart 的响应体结构
 */
export interface RestartQuestionsResponseDTO {
    status: number;
    message: string;
    id: number;
    name: string;
    questions: QuestionDTO[];
}

export interface AnswerDTO {
  answerID: number;
  sortOrder: number;
  answerCode: string;
  isDefault?: string | null; // 兼容 "a" / "y" / "" / null 等
  answerPrompt: string;
}

export interface QuestionDTO {
  fullAnswer(fullAnswer: any): string;
  qid: number;
  sortOrder: number;
  qType: 'drop' | 'yesno' | string;
  qCode: string;
  qPrompt: string;
  helpText?: string | null;
  mediaType?: string | null;
  mediaUrl?: string | null;
  maxAnswerLength?: number | null;
  answers: AnswerDTO[];
}

export interface AllSettingsQuestionsResponseDTO {
  status: number;
  message: string;
  id: number;
  name: 'Allsettings' | string;
  qsTitle?: string;
  mainButtonText?: string;
  mainButtonConfirm?: string;
  questions: QuestionDTO[];
}

/**
 * 提交给 /v2/UI/Answers 的单个答案的结构
 */
export interface QuestionAnswerPayload {
    questionID: number; // 对应 qid
    answerID: number;   // 对应所选答案的 answerID
    answer: string;     // 对应所选答案的 answerCode
}

/**
 * 提交给 /v2/UI/Answers 的完整请求体结构
 */
export interface PostAnswersRequestPayload {
  questionSetCode: 'GFSetting' | 'ROCSetting' | 'Allsettings' | string;
  questionAnswers: QuestionAnswerPayload[];
}
