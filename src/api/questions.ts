/**
 * Questions API types and client for IntelEdu
 * Uses the centralized api client from ./client
 */

import { api } from './client';

export type Difficulty = 'easy' | 'medium' | 'hard';
export type QuestionType = 'mcq' | 'true_false' | 'short_answer' | 'fill_blank';
export type FrontendQuestionFormat = 'multiple-choice' | 'theory' | 'fill-in-the-blanks';

export interface Question {
  id: number;
  user: number;
  user_username: string;
  document: number | null;
  document_name: string;
  question_type: QuestionType;
  question_type_display: string;
  question_stem: string;
  correct_answer: string;
  distractors: string[];
  all_options: string[];
  explanation: string;
  difficulty: Difficulty;
  difficulty_display: string;
  source_text: string;
  is_approved: boolean;
  created_at: string;
  updated_at: string;
}

export interface GenerateQuizRequest {
  document_id?: number;
  topic?: string;
  question_types?: FrontendQuestionFormat[];
  num_questions?: number;
  difficulty?: Difficulty;
}

export interface GenerateQuizResponse {
  message: string;
  count: number;
  questions: Question[];
}

export interface QuestionListResponse {
  count: number;
  questions: Question[];
}

export interface QuestionUpdatePayload {
  question_stem?: string;
  correct_answer?: string;
  distractors?: string[];
  explanation?: string;
  difficulty?: Difficulty;
  is_approved?: boolean;
}

// ─── API Client ───────────────────────────────────────────
// Uses the centralized api instance from ./client
// Base path is /api/questions (Django urls.py prefix)

const BASE = '/questions';

export const questionsApi = {
  list: (params?: { 
    document_id?: number; 
    question_type?: QuestionType; 
    difficulty?: Difficulty; 
    is_approved?: boolean 
  }) => {
    const searchParams = new URLSearchParams();
    if (params?.document_id) searchParams.set('document_id', String(params.document_id));
    if (params?.question_type) searchParams.set('question_type', params.question_type);
    if (params?.difficulty) searchParams.set('difficulty', params.difficulty);
    if (params?.is_approved !== undefined) searchParams.set('is_approved', String(params.is_approved));
    
    return api.get<QuestionListResponse>(`${BASE}/?${searchParams.toString()}`);
  },
  
  generate: (data: GenerateQuizRequest) => 
    api.post<GenerateQuizResponse>(`${BASE}/generate/`, data),
  
  get: (id: number) => api.get<Question>(`${BASE}/${id}/`),
  
  update: (id: number, data: QuestionUpdatePayload) =>
    api.patch<{ message: string; question: Question }>(`${BASE}/${id}/update/`, data),
  
  delete: (id: number) =>
    api.delete<{ message: string }>(`${BASE}/${id}/delete/`),
  
  approve: (id: number) =>
    api.post<{ message: string; question: Question }>(`${BASE}/${id}/approve/`, {}),
  
  getByDocument: (documentId: number) =>
    api.get<{ document: string; count: number; questions: Question[] }>(
      `${BASE}/document/${documentId}/`
    ),
};

export default questionsApi;