// src/api/documents.ts
import { api } from './client';

export interface Document {
  id: number;
  file_name: string;
  file_type: string;
  word_count: number;
  page_count: number | null;
  is_processed: boolean;
  created_at: string;
  updated_at: string;
  user_username: string;
  file_size?: string;
  raw_text?: string;
}

export interface DocumentsResponse {
  count: number;
  documents: Document[];
}

export interface DocumentTextResponse {
  id: number;
  file_name: string;
  raw_text: string;
  word_count: number;
  is_processed: boolean;
}

export const documentsApi = {
  list: () => api.get<DocumentsResponse>('/documents/'),

  upload: (file: File) => {
    const formData = new FormData();
    formData.append('file', file);
    return api.post<{ message: string; document: Document }>('/documents/upload/', formData);
  },

  get: (id: number) => api.get<Document>(`/documents/${id}/`),

  delete: (id: number) => api.delete(`/documents/${id}/delete/`),

  getText: (id: number) => api.get<DocumentTextResponse>(`/documents/${id}/text/`),
};