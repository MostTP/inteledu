import { useState, useCallback } from 'react';
import { summarizeApi } from '../api/summarize';
import type {
  SummarizeFromTextRequest,
  SummarizeFromDocumentRequest,
  SummarizeResponse,
} from '../api/summarize';

interface SummarizeState {
  summary: SummarizeResponse | null;
  isLoading: boolean;
  error: string | null;
}

export function useSummarize() {
  const [state, setState] = useState<SummarizeState>({
    summary: null,
    isLoading: false,
    error: null,
  });

  const generateSummary = useCallback(
    async (data: SummarizeFromTextRequest | SummarizeFromDocumentRequest) => {
      setState({ summary: null, isLoading: true, error: null });
      try {
        // Route to the correct endpoint based on payload shape
        const response =
          'content' in data
            ? await summarizeApi.generateFromText(data)
            : await summarizeApi.generate(data);

        setState({ summary: response, isLoading: false, error: null });
        return response;
      } catch (err) {
        const error =
          err instanceof Error ? err.message : 'Failed to generate summary';
        setState({ summary: null, isLoading: false, error });
        throw err;
      }
    },
    []
  );

  const reset = useCallback(() => {
    setState({ summary: null, isLoading: false, error: null });
  }, []);

  return {
    ...state,
    generateSummary,
    reset,
  };
}