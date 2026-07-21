/**
 * QuestionBank API client for IntelEdu
 */

import { api } from './client';

export interface QuestionBank {
  id: number;
  bank_name: string;
  topic_tag: string;
  question_count: number;
  is_public: boolean;
  created_at: string;
}

export interface QuestionBankDetail extends QuestionBank {
  description: string;
  questions: number[];
  questions_detail: QuestionDetail[];
  user_username: string;
  updated_at: string;
}

export interface QuestionDetail {
  id: number;
  question_stem: string;
  question_type: string;
  question_type_display: string;
  difficulty: string;
  correct_answer: string;
  distractors: string[];
  all_options: string[];
  explanation: string;
  source_text: string;
  document_name: string;
  is_approved: boolean;
  created_at: string;
}

export interface BankQuestion {
  id: number;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  subject: string;
  topic: string;
  question: string;
  isBookmarked: boolean;
  question_type: string;
  correct_answer: string;
  explanation: string;
  all_options: string[];
}

export interface BankQuestionResponse {
  count: number;
  questions: BankQuestion[];
}

export interface QuizSession {
  id: number;
  bank_name: string;
  score: number;
  total_questions: number;
  percentage_score: number;
  completed: boolean;
  started_at: string;
  completed_at: string | null;
}

const BASE = '/questionbank';

export const questionBankApi = {
  // Question Banks
  listBanks: () => api.get<{ count: number; question_banks: QuestionBank[] }>(`${BASE}/`),
  
  createBank: (data: { bank_name: string; topic_tag?: string; description?: string; question_ids?: number[]; is_public?: boolean }) =>
    api.post<{ message: string; question_bank: QuestionBankDetail }>(`${BASE}/create/`, data),
  
  getBank: (id: number) => api.get<QuestionBankDetail>(`${BASE}/${id}/`),
  
  updateBank: (id: number, data: Partial<QuestionBank>) =>
    api.patch<{ message: string; question_bank: QuestionBankDetail }>(`${BASE}/${id}/update/`, data),
  
  deleteBank: (id: number) => api.delete<{ message: string }>(`${BASE}/${id}/delete/`),
  
  addQuestions: (id: number, question_ids: number[]) =>
    api.post<{ message: string; question_bank: QuestionBankDetail }>(`${BASE}/${id}/add-questions/`, { question_ids }),
  
  removeQuestions: (id: number, question_ids: number[]) =>
    api.post<{ message: string; question_bank: QuestionBankDetail }>(`${BASE}/${id}/remove-questions/`, { question_ids }),

  // Questions for browsing
  listQuestions: (params?: { difficulty?: string; question_type?: string; search?: string }) => {
    const searchParams = new URLSearchParams();
    if (params?.difficulty) searchParams.set('difficulty', params.difficulty);
    if (params?.question_type) searchParams.set('question_type', params.question_type);
    if (params?.search) searchParams.set('search', params.search);
    return api.get<BankQuestionResponse>(`${BASE}/questions/?${searchParams.toString()}`);
  },
  
  getQuestionDetail: (questionId: number) =>
    api.get<QuestionDetail>(`${BASE}/questions/${questionId}/detail/`),
  
  toggleBookmark: (questionId: number) =>
    api.post<{ message: string; isBookmarked: boolean }>(`${BASE}/questions/${questionId}/bookmark/`, {}),

  // Quiz Sessions
  startQuiz: (bankId: number) =>
    api.post<{ message: string; session: QuizSession; questions: any[] }>(`${BASE}/quiz/start/${bankId}/`, {}),
  
  submitAnswer: (sessionId: number, questionId: number, answer: string) =>
    api.post<any>(`${BASE}/quiz/session/${sessionId}/answer/`, { question_id: questionId, answer }),
  
  completeQuiz: (sessionId: number) =>
    api.post<{ message: string; session: QuizSession; percentage: number }>(`${BASE}/quiz/session/${sessionId}/complete/`, {}),
  
  listSessions: () => api.get<{ count: number; sessions: QuizSession[] }>(`${BASE}/quiz/sessions/`),
};

export default questionBankApi;