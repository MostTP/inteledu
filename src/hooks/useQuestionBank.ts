/**
 * React hook for QuestionBank operations
 */
import { useState, useCallback } from 'react';
import { questionBankApi } from '../api/questionBank';
import type { QuestionBank, QuestionBankDetail, BankQuestion, QuizSession } from '../api/questionBank';

interface UseQuestionBankReturn {
  banks: QuestionBank[];
  currentBank: QuestionBankDetail | null;
  questions: BankQuestion[];
  sessions: QuizSession[];
  isLoading: boolean;
  error: string | null;
  
  fetchBanks: () => Promise<void>;
  fetchBank: (id: number) => Promise<void>;
  createBank: (data: Parameters<typeof questionBankApi.createBank>[0]) => Promise<void>;
  deleteBank: (id: number) => Promise<void>;
  addQuestionsToBank: (bankId: number, questionIds: number[]) => Promise<void>;
  
  fetchQuestions: (filters?: Parameters<typeof questionBankApi.listQuestions>[0]) => Promise<void>;
  toggleBookmark: (questionId: number) => Promise<void>;
  
  startQuiz: (bankId: number) => Promise<{ session: QuizSession; questions: any[] }>;
  submitAnswer: (sessionId: number, questionId: number, answer: string) => Promise<any>;
  completeQuiz: (sessionId: number) => Promise<any>;
  fetchSessions: () => Promise<void>;
  
  clearError: () => void;
}

export function useQuestionBank(): UseQuestionBankReturn {
  const [banks, setBanks] = useState<QuestionBank[]>([]);
  const [currentBank, setCurrentBank] = useState<QuestionBankDetail | null>(null);
  const [questions, setQuestions] = useState<BankQuestion[]>([]);
  const [sessions, setSessions] = useState<QuizSession[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const clearError = useCallback(() => setError(null), []);

  const fetchBanks = useCallback(async () => {
    setIsLoading(true);
    try {
      const res = await questionBankApi.listBanks();
      setBanks(res.question_banks);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch banks');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const fetchBank = useCallback(async (id: number) => {
    setIsLoading(true);
    try {
      const res = await questionBankApi.getBank(id);
      setCurrentBank(res);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch bank');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const createBank = useCallback(async (data: Parameters<typeof questionBankApi.createBank>[0]) => {
    setIsLoading(true);
    try {
      await questionBankApi.createBank(data);
      await fetchBanks();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create bank');
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [fetchBanks]);

  const deleteBank = useCallback(async (id: number) => {
    setIsLoading(true);
    try {
      await questionBankApi.deleteBank(id);
      setBanks(prev => prev.filter(b => b.id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete bank');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const addQuestionsToBank = useCallback(async (bankId: number, questionIds: number[]) => {
    setIsLoading(true);
    try {
      await questionBankApi.addQuestions(bankId, questionIds);
      await fetchBank(bankId);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add questions');
    } finally {
      setIsLoading(false);
    }
  }, [fetchBank]);

  const fetchQuestions = useCallback(async (filters?: Parameters<typeof questionBankApi.listQuestions>[0]) => {
    setIsLoading(true);
    try {
      const res = await questionBankApi.listQuestions(filters);
      setQuestions(res.questions);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch questions');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const toggleBookmark = useCallback(async (questionId: number) => {
    try {
      const res = await questionBankApi.toggleBookmark(questionId);
      setQuestions(prev => prev.map(q => 
        q.id === questionId ? { ...q, isBookmarked: res.isBookmarked } : q
      ));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to toggle bookmark');
    }
  }, []);

  const startQuiz = useCallback(async (bankId: number) => {
    setIsLoading(true);
    try {
      const res = await questionBankApi.startQuiz(bankId);
      return { session: res.session, questions: res.questions };
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to start quiz');
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const submitAnswer = useCallback(async (sessionId: number, questionId: number, answer: string) => {
    try {
      return await questionBankApi.submitAnswer(sessionId, questionId, answer);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to submit answer');
      throw err;
    }
  }, []);

  const completeQuiz = useCallback(async (sessionId: number) => {
    try {
      return await questionBankApi.completeQuiz(sessionId);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to complete quiz');
      throw err;
    }
  }, []);

  const fetchSessions = useCallback(async () => {
    setIsLoading(true);
    try {
      const res = await questionBankApi.listSessions();
      setSessions(res.sessions);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch sessions');
    } finally {
      setIsLoading(false);
    }
  }, []);

  return {
    banks,
    currentBank,
    questions,
    sessions,
    isLoading,
    error,
    fetchBanks,
    fetchBank,
    createBank,
    deleteBank,
    addQuestionsToBank,
    fetchQuestions,
    toggleBookmark,
    startQuiz,
    submitAnswer,
    completeQuiz,
    fetchSessions,
    clearError,
  };
}