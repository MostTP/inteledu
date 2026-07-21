import { useState, useEffect } from 'react';
import { useParams, useSearchParams, Link } from 'react-router-dom';
import StudentSidebar from '../Components/StudentSidebar';
import { questionBankApi } from '../api/questionBank';
import type { QuestionDetail } from '../api/questionBank';

export default function QuestionDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [searchParams] = useSearchParams();
  const isPracticeMode = searchParams.get('mode') === 'practice';
  
  const [question, setQuestion] = useState<QuestionDetail | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Practice mode state
  const [selectedAnswer, setSelectedAnswer] = useState('');
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  // Reset practice state when question ID changes
  useEffect(() => {
    setSelectedAnswer('');
    setHasSubmitted(false);
    setIsCorrect(false);
  }, [id]);

  useEffect(() => {
    loadQuestion();
  }, [id]);

  const loadQuestion = async () => {
    if (!id) {
      setError('No question ID provided');
      setIsLoading(false);
      return;
    }
    
    console.log('🚀 Fetching question detail for ID:', id);
    setIsLoading(true);
    setError('');
    setQuestion(null);
    
    try {
      const data = await questionBankApi.getQuestionDetail(Number(id));
      console.log('✅ API Response:', data);
      setQuestion(data);
    } catch (err) {
      console.error('❌ API Error:', err);
      setError(err instanceof Error ? err.message : 'Failed to load question');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = () => {
    if (!question || !selectedAnswer) return;
    const correct = selectedAnswer.trim().toLowerCase() === question.correct_answer.trim().toLowerCase();
    setIsCorrect(correct);
    setHasSubmitted(true);
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return { bg: '#ecfdf5', text: '#059669', border: '#a7f3d0' };
      case 'Medium': return { bg: '#fff7ed', text: '#d97706', border: '#fed7aa' };
      case 'Hard': return { bg: '#fef2f2', text: '#dc2626', border: '#fecaca' };
      default: return { bg: '#f3f4f6', text: '#6b7280', border: '#e5e7eb' };
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex" style={{ backgroundColor: '#f9fafb' }}>
        <StudentSidebar />
        <main className="flex-1 p-8 flex items-center justify-center">
          <div className="w-8 h-8 border-2 border-t-transparent border-indigo-500 rounded-full animate-spin" />
        </main>
      </div>
    );
  }

  if (error || !question) {
    return (
      <div className="min-h-screen flex" style={{ backgroundColor: '#f9fafb' }}>
        <StudentSidebar />
        <main className="flex-1 p-8">
          <div className="bg-white rounded-2xl p-8 text-center" style={{ border: '1px solid #f3f4f6' }}>
            <p className="text-sm" style={{ color: '#dc2626' }}>{error || 'Question not found'}</p>
            <Link to="/student/question-bank" className="mt-4 inline-block text-sm font-medium" style={{ color: '#4f46e5' }}>
              ← Back to Question Bank
            </Link>
          </div>
        </main>
      </div>
    );
  }

  const diffColors = getDifficultyColor(question.difficulty);

  return (
    <div className="min-h-screen flex" style={{ backgroundColor: '#f9fafb', fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif" }}>
      <StudentSidebar />

      <main className="flex-1 p-6 lg:p-8 overflow-auto">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 mb-6 text-sm">
          <Link to="/student/question-bank" className="no-underline transition-colors hover:underline" style={{ color: '#6b7280' }}>
            Question Bank
          </Link>
          <span style={{ color: '#9ca3af' }}>/</span>
          <span style={{ color: '#111827' }}>{isPracticeMode ? 'Practice' : 'View'}</span>
        </div>

        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs font-medium px-2.5 py-1 rounded-full" style={{ backgroundColor: diffColors.bg, color: diffColors.text }}>
              {question.difficulty}
            </span>
            <span className="text-xs px-2.5 py-1 rounded-full" style={{ backgroundColor: '#eef2ff', color: '#4f46e5' }}>
              {question.question_type_display}
            </span>
            <span className="text-xs" style={{ color: '#9ca3af' }}>{question.document_name}</span>
          </div>
          <h1 className="text-xl font-bold" style={{ color: '#111827' }}>{question.question_stem}</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Question Card */}
            <div className="bg-white rounded-2xl p-6" style={{ border: '1px solid #f3f4f6' }}>
              <p className="text-sm font-medium mb-4" style={{ color: '#6b7280' }}>
                {isPracticeMode ? 'Select your answer:' : 'Correct Answer:'}
              </p>

              {/* MCQ Options */}
              {question.question_type === 'mcq' && question.all_options.length > 0 && (
                <div className="space-y-3">
                  {question.all_options.map((option, idx) => {
                    const isSelected = selectedAnswer === option;
                    const isCorrectOption = option === question.correct_answer;
                    
                    let optionStyle = {
                      bg: '#ffffff',
                      border: '#e5e7eb',
                      text: '#374151',
                    };

                    if (hasSubmitted) {
                      if (isCorrectOption) {
                        optionStyle = { bg: '#ecfdf5', border: '#10b981', text: '#059669' };
                      } else if (isSelected && !isCorrectOption) {
                        optionStyle = { bg: '#fef2f2', border: '#dc2626', text: '#dc2626' };
                      }
                    } else if (isSelected) {
                      optionStyle = { bg: '#eef2ff', border: '#4f46e5', text: '#4f46e5' };
                    }

                    return (
                      <button
                        key={idx}
                        onClick={() => !hasSubmitted && setSelectedAnswer(option)}
                        disabled={hasSubmitted}
                        className="w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all border disabled:cursor-default"
                        style={{
                          backgroundColor: optionStyle.bg,
                          borderColor: optionStyle.border,
                          color: optionStyle.text,
                        }}
                      >
                        <span className="mr-3">{String.fromCharCode(65 + idx)}.</span>
                        {option}
                        {hasSubmitted && isCorrectOption && (
                          <span className="ml-auto float-right text-xs font-bold">✓ Correct</span>
                        )}
                        {hasSubmitted && isSelected && !isCorrectOption && (
                          <span className="ml-auto float-right text-xs font-bold">✗ Wrong</span>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}

              {/* True/False */}
              {question.question_type === 'true_false' && (
                <div className="flex gap-3">
                  {['true', 'false'].map((val) => (
                    <button
                      key={val}
                      onClick={() => !hasSubmitted && setSelectedAnswer(val)}
                      disabled={hasSubmitted}
                      className="flex-1 px-4 py-3 rounded-xl text-sm font-medium border transition-all capitalize disabled:cursor-default"
                      style={{
                        backgroundColor: selectedAnswer === val ? '#eef2ff' : '#ffffff',
                        borderColor: selectedAnswer === val ? '#4f46e5' : '#e5e7eb',
                        color: selectedAnswer === val ? '#4f46e5' : '#374151',
                      }}
                    >
                      {val}
                    </button>
                  ))}
                </div>
              )}

              {/* Short Answer / Fill Blank */}
              {(question.question_type === 'short_answer' || question.question_type === 'fill_blank') && (
                <div className="space-y-3">
                  <input
                    type="text"
                    value={selectedAnswer}
                    onChange={(e) => !hasSubmitted && setSelectedAnswer(e.target.value)}
                    disabled={hasSubmitted}
                    placeholder="Type your answer..."
                    className="w-full px-4 py-3 rounded-xl text-sm outline-none"
                    style={{ border: '1px solid #e5e7eb', color: '#111827' }}
                  />
                </div>
              )}

              {/* Submit Button */}
              {isPracticeMode && !hasSubmitted && (
                <button
                  onClick={handleSubmit}
                  disabled={!selectedAnswer}
                  className="w-full mt-4 py-3 rounded-xl text-sm font-medium border-none cursor-pointer transition-colors disabled:opacity-50"
                  style={{ backgroundColor: selectedAnswer ? '#4f46e5' : '#e5e7eb', color: selectedAnswer ? '#ffffff' : '#9ca3af' }}
                >
                  Submit Answer
                </button>
              )}

              {/* Result Feedback */}
              {hasSubmitted && (
                <div className="mt-4 p-4 rounded-xl" style={{
                  backgroundColor: isCorrect ? '#ecfdf5' : '#fef2f2',
                  border: `1px solid ${isCorrect ? '#a7f3d0' : '#fecaca'}`,
                }}>
                  <p className="text-sm font-medium" style={{ color: isCorrect ? '#059669' : '#dc2626' }}>
                    {isCorrect ? '✓ Correct!' : '✗ Incorrect'}
                  </p>
                  {!isCorrect && (
                    <p className="text-sm mt-1" style={{ color: '#374151' }}>
                      Correct answer: <span className="font-medium">{question.correct_answer}</span>
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* Explanation */}
            {(hasSubmitted || !isPracticeMode) && question.explanation && (
              <div className="bg-white rounded-2xl p-6" style={{ border: '1px solid #f3f4f6' }}>
                <h3 className="text-sm font-semibold mb-2" style={{ color: '#111827' }}>Explanation</h3>
                <p className="text-sm leading-relaxed" style={{ color: '#6b7280' }}>{question.explanation}</p>
              </div>
            )}
          </div>

          {/* Sidebar Info */}
          <div className="space-y-4">
            <div className="bg-white rounded-2xl p-5" style={{ border: '1px solid #f3f4f6' }}>
              <h3 className="text-sm font-semibold mb-3" style={{ color: '#111827' }}>Question Info</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span style={{ color: '#6b7280' }}>Type</span>
                  <span style={{ color: '#111827' }}>{question.question_type_display}</span>
                </div>
                <div className="flex justify-between">
                  <span style={{ color: '#6b7280' }}>Difficulty</span>
                  <span style={{ color: diffColors.text }}>{question.difficulty}</span>
                </div>
                <div className="flex justify-between">
                  <span style={{ color: '#6b7280' }}>Source</span>
                  <span style={{ color: '#111827' }}>{question.document_name}</span>
                </div>
                <div className="flex justify-between">
                  <span style={{ color: '#6b7280' }}>Created</span>
                  <span style={{ color: '#111827' }}>{new Date(question.created_at).toLocaleDateString()}</span>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="bg-white rounded-2xl p-5" style={{ border: '1px solid #f3f4f6' }}>
              <h3 className="text-sm font-semibold mb-3" style={{ color: '#111827' }}>Actions</h3>
              <div className="space-y-2">
                {!isPracticeMode ? (
                  <Link
                    to={`/student/question/${id}?mode=practice`}
                    className="block w-full text-center py-2.5 rounded-xl text-sm font-medium no-underline transition-colors"
                    style={{ backgroundColor: '#4f46e5', color: '#ffffff' }}
                  >
                    Start Practice
                  </Link>
                ) : (
                  <button
                    onClick={() => { setHasSubmitted(false); setSelectedAnswer(''); setIsCorrect(false); }}
                    className="w-full py-2.5 rounded-xl text-sm font-medium border-none cursor-pointer transition-colors"
                    style={{ backgroundColor: '#4f46e5', color: '#ffffff' }}
                  >
                    Retry
                  </button>
                )}
                <Link
                  to="/student/question-bank"
                  className="block w-full text-center py-2.5 rounded-xl text-sm font-medium no-underline transition-colors"
                  style={{ backgroundColor: '#f3f4f6', color: '#374151' }}
                >
                  Back to Bank
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}