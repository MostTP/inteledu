import { useState, useEffect } from 'react';
import StudentSidebar from '../Components/StudentSidebar';
import { Link } from 'react-router-dom';
import { useQuestionBank } from '../hooks/useQuestionBank'

const stats = [
  {
    label: 'Available',
    value: '0',
    iconBg: '#eef2ff',
    iconColor: '#4f46e5',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" />
      </svg>
    ),
  },
  {
    label: 'Bookmarked',
    value: '0',
    iconBg: '#fef2f2',
    iconColor: '#ef4444',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.208 48.208 0 0111.186 0z" />
      </svg>
    ),
  },
  {
    label: 'Practiced',
    value: '0',
    iconBg: '#ecfdf5',
    iconColor: '#10b981',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    label: 'Accuracy',
    value: '0%',
    iconBg: '#fff7ed',
    iconColor: '#f97316',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
      </svg>
    ),
  },
];

export default function QuestionBankPage() {
  const [activeTab, setActiveTab] = useState<'all' | 'bookmarks'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [difficultyFilter, setDifficultyFilter] = useState('');
  
  const {
    questions,
    sessions,
    isLoading,
    error,
    fetchQuestions,
    toggleBookmark,
    fetchSessions,
    clearError,
  } = useQuestionBank();

  useEffect(() => {
    fetchQuestions();
    fetchSessions();
  }, [fetchQuestions, fetchSessions]);

  // Update practiced count from sessions
  const practicedCount = sessions.filter(s => s.completed).length;
  const accuracy = sessions.length > 0
    ? Math.round(sessions.filter(s => s.completed).reduce((acc, s) => acc + (s.percentage_score || 0), 0) / sessions.filter(s => s.completed).length)
    : 0;

  const bookmarkedCount = questions.filter(q => q.isBookmarked).length;

  const filteredQuestions = questions.filter((q) => {
    if (activeTab === 'bookmarks' && !q.isBookmarked) return false;
    if (difficultyFilter && q.difficulty !== difficultyFilter) return false;
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      return (
        q.question.toLowerCase().includes(query) ||
        q.subject.toLowerCase().includes(query) ||
        q.topic.toLowerCase().includes(query)
      );
    }
    return true;
  });

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return { bg: '#ecfdf5', text: '#059669' };
      case 'Medium': return { bg: '#fff7ed', text: '#d97706' };
      case 'Hard': return { bg: '#fef2f2', text: '#dc2626' };
      default: return { bg: '#f3f4f6', text: '#6b7280' };
    }
  };

  const dynamicStats = stats.map((s, i) => {
    if (i === 0) return { ...s, value: questions.length.toString() };
    if (i === 1) return { ...s, value: bookmarkedCount.toString() };
    if (i === 2) return { ...s, value: practicedCount.toString() };
    if (i === 3) return { ...s, value: `${accuracy}%` };
    return s;
  });

  return (
    <div className="min-h-screen flex" style={{ backgroundColor: '#f9fafb', fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif" }}>
      <StudentSidebar />

      <main className="flex-1 p-8 overflow-auto">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold mb-1" style={{ color: '#111827' }}>Question Bank</h1>
            <p className="text-sm" style={{ color: '#6b7280' }}>
              Browse, bookmark, and practice questions from your lecturers
            </p>
          </div>
          <Link
            to="/student/generator"
            className="px-4 py-2.5 rounded-xl text-sm font-medium no-underline transition-colors"
            style={{ backgroundColor: '#4f46e5', color: '#ffffff' }}
          >
            + Generate Questions
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {dynamicStats.map((stat, i) => (
            <div key={i} className="bg-white rounded-2xl p-5" style={{ border: '1px solid #f3f4f6' }}>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: stat.iconBg }}>
                  <div style={{ color: stat.iconColor }}>{stat.icon}</div>
                </div>
                <span className="text-xs font-medium" style={{ color: '#6b7280' }}>{stat.label}</span>
              </div>
              <p className="text-2xl font-bold" style={{ color: '#111827' }}>{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-2 mb-6">
          <button
            onClick={() => setActiveTab('all')}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium border-none cursor-pointer transition-colors"
            style={{
              backgroundColor: activeTab === 'all' ? '#eef2ff' : 'transparent',
              color: activeTab === 'all' ? '#4f46e5' : '#6b7280',
            }}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" />
            </svg>
            Browse All
          </button>
          <button
            onClick={() => setActiveTab('bookmarks')}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium border-none cursor-pointer transition-colors"
            style={{
              backgroundColor: activeTab === 'bookmarks' ? '#eef2ff' : 'transparent',
              color: activeTab === 'bookmarks' ? '#4f46e5' : '#6b7280',
            }}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
              <path strokeLinecap="round" stroke-linejoin="round" d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.208 48.208 0 0111.186 0z" />
            </svg>
            Bookmarks
            <span className="ml-1 text-xs px-1.5 py-0.5 rounded-full" style={{ backgroundColor: '#e0e7ff', color: '#4f46e5' }}>
              {bookmarkedCount}
            </span>
          </button>
        </div>

        {/* Search & Filter */}
        <div className="flex items-center gap-4 mb-6">
          <div className="flex-1 relative">
            <div className="absolute left-4 top-1/2 -translate-y-1/2">
              <svg className="w-4 h-4" fill="none" stroke="#9ca3af" viewBox="0 0 24 24" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
              </svg>
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search questions, tags, or materials...."
              className="w-full pl-10 pr-4 py-3 rounded-xl text-sm outline-none"
              style={{ backgroundColor: '#ffffff', border: '1px solid #e5e7eb', color: '#111827' }}
            />
          </div>
          <select
            value={difficultyFilter}
            onChange={(e) => setDifficultyFilter(e.target.value)}
            className="px-4 py-3 rounded-xl text-sm outline-none cursor-pointer"
            style={{ backgroundColor: '#ffffff', border: '1px solid #e5e7eb', color: '#6b7280', minWidth: '140px' }}
          >
            <option value="">All Difficulties</option>
            <option value="Easy">Easy</option>
            <option value="Medium">Medium</option>
            <option value="Hard">Hard</option>
          </select>
        </div>

        {/* Error */}
        {error && (
          <div className="mb-4 p-4 rounded-xl text-sm flex items-center justify-between" style={{ backgroundColor: '#fef2f2', color: '#dc2626' }}>
            <span>{error}</span>
            <button onClick={clearError} className="text-xs font-medium hover:underline">Dismiss</button>
          </div>
        )}

        {/* Loading */}
        {isLoading && (
          <div className="text-center py-12">
            <div className="w-8 h-8 border-2 border-t-transparent border-indigo-500 rounded-full animate-spin mx-auto mb-2" />
            <p className="text-sm" style={{ color: '#6b7280' }}>Loading questions...</p>
          </div>
        )}

        {/* Questions Grid */}
        {!isLoading && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {filteredQuestions.length === 0 ? (
              <div className="col-span-2 text-center py-12">
                <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4" style={{ backgroundColor: '#f3f4f6' }}>
                  <svg className="w-8 h-8" fill="none" stroke="#9ca3af" viewBox="0 0 24 24" strokeWidth="1.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9 5.25h.008v.008H12v-.008z" />
                  </svg>
                </div>
                <p className="text-sm font-medium mb-1" style={{ color: '#6b7280' }}>No questions found</p>
                <p className="text-xs" style={{ color: '#9ca3af' }}>Try adjusting your filters or generate new questions</p>
              </div>
            ) : (
              filteredQuestions.map((question) => {
                const diffColors = getDifficultyColor(question.difficulty);
                return (
                  <div key={question.id} className="bg-white rounded-2xl p-5 transition-shadow hover:shadow-sm" style={{ border: '1px solid #f3f4f6' }}>
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-medium px-2.5 py-1 rounded-full" style={{ backgroundColor: diffColors.bg, color: diffColors.text }}>
                          {question.difficulty}
                        </span>
                        <span className="text-xs" style={{ color: '#9ca3af' }}>{question.subject}</span>
                      </div>
                      <button
                        onClick={() => toggleBookmark(question.id)}
                        className="p-1.5 rounded-lg border-none bg-transparent cursor-pointer transition-colors hover:bg-gray-50"
                        style={{ color: question.isBookmarked ? '#4f46e5' : '#d1d5db' }}
                      >
                        <svg className="w-5 h-5" fill={question.isBookmarked ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.208 48.208 0 0111.186 0z" />
                        </svg>
                      </button>
                    </div>

                    <p className="text-sm font-medium mb-3 leading-relaxed" style={{ color: '#111827' }}>
                      {question.question}
                    </p>

                    <div className="flex items-center justify-between">
                      <span className="text-xs" style={{ color: '#9ca3af' }}>{question.topic}</span>
                      <div className="flex items-center gap-2">
                        <Link
                          to={`/student/question/${question.id}`}
                          className="text-xs font-medium px-3 py-1.5 rounded-lg no-underline transition-colors hover:bg-gray-50"
                          style={{ color: '#374151' }}
                        >
                          View
                        </Link>
                        <Link
                          to={`/student/question/${question.id}?mode=practice`}
                          className="text-xs font-medium px-3 py-1.5 rounded-lg no-underline transition-colors"
                          style={{ backgroundColor: '#eef2ff', color: '#4f46e5' }}
                        >
                          Practice
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        )}
      </main>
    </div>
  );
}