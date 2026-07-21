// src/hooks/useDocuments.ts
import { useState, useEffect, useCallback } from 'react';
import { documentsApi } from '../api/documents';
import type { Document } from '../api/documents';

interface DocumentsState {
  documents: Document[];
  count: number;
  isLoading: boolean;
  error: string | null;
}

export function useDocuments() {
  const [state, setState] = useState<DocumentsState>({
    documents: [],
    count: 0,
    isLoading: true,
    error: null,
  });

  const fetchDocuments = useCallback(async () => {
    setState(prev => ({ ...prev, isLoading: true, error: null }));
    try {
      const response = await documentsApi.list();
      setState({
        documents: response.documents,
        count: response.count,
        isLoading: false,
        error: null,
      });
    } catch (err) {
      setState(prev => ({
        ...prev,
        isLoading: false,
        error: err instanceof Error ? err.message : 'Failed to fetch documents',
      }));
    }
  }, []);

  useEffect(() => {
    fetchDocuments();
  }, [fetchDocuments]);

  const uploadDocument = useCallback(async (file: File) => {
    const response = await documentsApi.upload(file);
    setState(prev => ({
      ...prev,
      documents: [response.document, ...prev.documents],
      count: prev.count + 1,
    }));
    return response;
  }, []);

  const deleteDocument = useCallback(async (id: number) => {
    await documentsApi.delete(id);
    setState(prev => ({
      ...prev,
      documents: prev.documents.filter(d => d.id !== id),
      count: prev.count - 1,
    }));
  }, []);

  return {
    ...state,
    refresh: fetchDocuments,
    uploadDocument,
    deleteDocument,
  };
}