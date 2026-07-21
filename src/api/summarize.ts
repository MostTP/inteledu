import { api } from './client';

export interface SummarizeFromDocumentRequest {
  document_id: number;
  summary_type: 'extractive' | 'abstractive';
  max_length?: number;
  min_length?: number;
}

export interface SummarizeFromTextRequest {
  title: string;
  content: string;
  summary_type: 'extractive' | 'abstractive';
  max_length?: number;
  min_length?: number;
}

export interface SummaryData {
  id: number;
  user: number;
  user_username: string;
  document: number;
  document_name: string;
  summary_text: string;
  summary_type: string;
  original_word_count: number;
  summary_word_count: number;
  compression_ratio: number;
  created_at: string;
}

export interface SummarizeResponse {
  message: string;
  summary: SummaryData;
}

export interface SummaryListResponse {
  count: number;
  summaries: SummaryData[];
}

export const summarizeApi = {
  generate: (data: SummarizeFromDocumentRequest) =>
    api.post<SummarizeResponse>('/summarize/generate/', data),

  generateFromText: (data: SummarizeFromTextRequest) =>
    api.post<SummarizeResponse>('/summarize/generate-text/', data),

  list: () => api.get<SummaryListResponse>('/summarize/'),

  get: (id: number) => api.get<SummaryData>(`/summarize/${id}/`),

  delete: (id: number) => api.delete(`/summarize/${id}/delete/`),
  
  getByDocument: (documentId: number) =>
    api.get<{document: string; count: number; summaries: SummaryData[]}>(
      `/summarize/document/${documentId}/`
    ),
};