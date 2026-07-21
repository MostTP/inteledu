/**
 * React hook for question generation and management
 */
import { useState, useCallback } from 'react';
import { questionsApi } from '../api/questions';
import type { Question, GenerateQuizRequest, QuestionUpdatePayload } from '../api/questions';

interface UseQuestionsReturn {
  questions: Question[];
  isLoading: boolean;
  isGenerating: boolean;
  error: string | null;
  generateQuiz: (request: GenerateQuizRequest) => Promise<void>;
  fetchQuestions: (filters?: Parameters<typeof questionsApi.list>[0]) => Promise<void>;
  updateQuestion: (id: number, data: QuestionUpdatePayload) => Promise<void>;
  deleteQuestion: (id: number) => Promise<void>;
  approveQuestion: (id: number) => Promise<void>;
  clearError: () => void;
}

export function useQuestions(): UseQuestionsReturn {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const clearError = useCallback(() => setError(null), []);

  const fetchQuestions = useCallback(async (filters?: Parameters<typeof questionsApi.list>[0]) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await questionsApi.list(filters);
      setQuestions(response.questions);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch questions');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const generateQuiz = useCallback(async (request: GenerateQuizRequest) => {
    setIsGenerating(true);
    setError(null);
    try {
      const response = await questionsApi.generate(request);
      setQuestions(response.questions);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to generate questions');
      throw err;
    } finally {
      setIsGenerating(false);
    }
  }, []);

  const updateQuestion = useCallback(async (id: number, data: QuestionUpdatePayload) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await questionsApi.update(id, data);
      setQuestions(prev => prev.map(q => q.id === id ? response.question : q));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update question');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const deleteQuestion = useCallback(async (id: number) => {
    setIsLoading(true);
    setError(null);
    try {
      await questionsApi.delete(id);
      setQuestions(prev => prev.filter(q => q.id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete question');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const approveQuestion = useCallback(async (id: number) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await questionsApi.approve(id);
      setQuestions(prev => prev.map(q => q.id === id ? response.question : q));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to approve question');
    } finally {
      setIsLoading(false);
    }
  }, []);

  return {
    questions,
    isLoading,
    isGenerating,
    error,
    generateQuiz,
    fetchQuestions,
    updateQuestion,
    deleteQuestion,
    approveQuestion,
    clearError,
  };
}