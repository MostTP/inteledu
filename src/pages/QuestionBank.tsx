import React, { useState } from 'react';
import StudentSidebar from '../Components/StudentSidebar';
import { Link } from 'react-router-dom';

interface Question {
    id: number;
    difficulty: 'Easy' | 'Medium' | 'Hard';
    subject: string;
    topic: string;
    question: string;
    isBookmarked: boolean;
}

const stats = [
    {
        label: 'Available',
        value: '24',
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
        value: '1',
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

const questionsData: Question[] = [
    {
        id: 1,
        difficulty: 'Easy',
        subject: 'Computer Science',
        topic: 'Neural Networks and Deep Learning',
        question: 'What is the fundamental computational unit of a neural network',
        isBookmarked: false,
    },
    {
        id: 2,
        difficulty: 'Easy',
        subject: 'Computer Science',
        topic: 'Neural Networks and Deep Learning',
        question: 'Which algorithm efficiently computes gradients by applying the chain rule backward through the network?',
        isBookmarked: false,
    },
    {
        id: 3,
        difficulty: 'Easy',
        subject: 'Computer Science',
        topic: 'Neural Networks and Deep Learning',
        question: 'Which algorithm efficiently computes gradients by applying the chain rule backward through the network?',
        isBookmarked: false,
    },
    {
        id: 4,
        difficulty: 'Easy',
        subject: 'Computer Science',
        topic: 'Neural Networks and Deep Learning',
        question: 'Which algorithm efficiently computes gradients by applying the chain rule backward through the network?',
        isBookmarked: false,
    },
    {
        id: 5,
        difficulty: 'Easy',
        subject: 'Computer Science',
        topic: 'Neural Networks and Deep Learning',
        question: 'Which algorithm efficiently computes gradients by applying the chain rule backward through the network?',
        isBookmarked: false,
    },
    {
        id: 6,
        difficulty: 'Easy',
        subject: 'Computer Science',
        topic: 'Neural Networks and Deep Learning',
        question: 'Which algorithm efficiently computes gradients by applying the chain rule backward through the network?',
        isBookmarked: false,
    },
];

export default function QuestionBankPage() {
    const [activeTab, setActiveTab] = useState<'all' | 'bookmarks'>('all');
    const [searchQuery, setSearchQuery] = useState('');
    const [questions, setQuestions] = useState<Question[]>(questionsData);
    const [bookmarkedCount] = useState(1);

    const toggleBookmark = (id: number) => {
        setQuestions((prev) =>
            prev.map((q) => (q.id === id ? { ...q, isBookmarked: !q.isBookmarked } : q))
        );
    };

    const filteredQuestions = questions.filter((q) => {
        if (activeTab === 'bookmarks' && !q.isBookmarked) return false;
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
            case 'Easy':
                return { bg: '#ecfdf5', text: '#059669' };
            case 'Medium':
                return { bg: '#fff7ed', text: '#d97706' };
            case 'Hard':
                return { bg: '#fef2f2', text: '#dc2626' };
            default:
                return { bg: '#f3f4f6', text: '#6b7280' };
        }
    };

    return (
        <div className="min-h-screen flex" style={{ backgroundColor: '#f9fafb', fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif" }}>

            {/* Sidebar */}
            <StudentSidebar />

            {/* Main Content */}
            <main className="flex-1 p-8 overflow-auto">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-2xl font-bold mb-1" style={{ color: '#111827' }}>Question Bank</h1>
                    <p className="text-sm" style={{ color: '#6b7280' }}>
                        Browse, bookmark, and practice questions from your lecturers
                    </p>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                    {stats.map((stat, i) => (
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
                            <path strokeLinecap="round" strokeLinejoin="round" d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.208 48.208 0 0111.186 0z" />
                        </svg>
                        Bookmarks
                        <span
                            className="ml-1 text-xs px-1.5 py-0.5 rounded-full"
                            style={{ backgroundColor: '#e0e7ff', color: '#4f46e5' }}
                        >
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
                            style={{
                                backgroundColor: '#ffffff',
                                border: '1px solid #e5e7eb',
                                color: '#111827',
                            }}
                        />
                    </div>
                    <select
                        className="px-4 py-3 rounded-xl text-sm outline-none cursor-pointer"
                        style={{
                            backgroundColor: '#ffffff',
                            border: '1px solid #e5e7eb',
                            color: '#6b7280',
                            minWidth: '140px',
                        }}
                    >
                        <option>All Subjects</option>
                        <option>Computer Science</option>
                        <option>Mathematics</option>
                        <option>Physics</option>
                    </select>
                </div>

                {/* Questions Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    {filteredQuestions.map((question) => {
                        const diffColors = getDifficultyColor(question.difficulty);
                        return (
                            <div
                                key={question.id}
                                className="bg-white rounded-2xl p-5 transition-shadow hover:shadow-sm"
                                style={{ border: '1px solid #f3f4f6' }}
                            >
                                {/* Tags & Bookmark */}
                                <div className="flex items-center justify-between mb-3">
                                    <div className="flex items-center gap-2">
                                        <span
                                            className="text-xs font-medium px-2.5 py-1 rounded-full"
                                            style={{ backgroundColor: diffColors.bg, color: diffColors.text }}
                                        >
                                            {question.difficulty}
                                        </span>
                                        <span className="text-xs" style={{ color: '#9ca3af' }}>
                                            {question.subject}
                                        </span>
                                    </div>
                                    <button
                                        onClick={() => toggleBookmark(question.id)}
                                        className="p-1.5 rounded-lg border-none bg-transparent cursor-pointer transition-colors hover:bg-gray-50"
                                        style={{ color: question.isBookmarked ? '#4f46e5' : '#d1d5db' }}
                                    >
                                        <svg
                                            className="w-5 h-5"
                                            fill={question.isBookmarked ? 'currentColor' : 'none'}
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                            strokeWidth="1.5"
                                        >
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.208 48.208 0 0111.186 0z" />
                                        </svg>
                                    </button>
                                </div>

                                {/* Question */}
                                <p className="text-sm font-medium mb-3 leading-relaxed" style={{ color: '#111827' }}>
                                    {question.question}
                                </p>

                                {/* Topic & Actions */}
                                <div className="flex items-center justify-between">
                                    <span className="text-xs" style={{ color: '#9ca3af' }}>
                                        {question.topic}
                                    </span>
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
                    })}
                </div>
            </main>
        </div>
    );
}