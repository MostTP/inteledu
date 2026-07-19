import React, { useState } from 'react';
import StudentSidebar from '../Components/StudentSidebar';
import { useSearchParams } from 'react-router-dom';

interface Option {
    id: string;
    text: string;
}

interface Question {
    id: number;
    difficulty: 'Easy' | 'Medium' | 'Hard';
    subject: string;
    topic: string;
    question: string;
    options: Option[];
    correctAnswer: string;
    explanation: string;
}

const questionData: Question = {
    id: 1,
    difficulty: 'Easy',
    subject: 'Computer Science',
    topic: 'Neural Networks and Deep Learning',
    question: 'What is the fundamental computational unit of a neural network?',
    options: [
        { id: 'A', text: 'A neuron (or node) that receives inputs, applies weights, adds a bias, and passes the result through an activation function.' },
        { id: 'B', text: 'A layer that connects all inputs to all outputs in a fully connected manner.' },
        { id: 'C', text: 'A backpropagation algorithm that adjusts weights during training.' },
        { id: 'D', text: 'A gradient descent optimizer that minimizes the loss function.' },
    ],
    correctAnswer: 'A',
    explanation: 'A neuron (or node) is the fundamental computational unit of a neural network. It receives one or more inputs, applies weights to them, adds a bias term, and passes the weighted sum through an activation function to produce an output. Multiple neurons organized into layers form the complete neural network architecture.',
};

export default function QuestionDetailPage() {
    const [selectedOption, setSelectedOption] = useState<string | null>(null);
    const [showResult, setShowResult] = useState(false);

    // Inside component:
    const [searchParams] = useSearchParams();
    const initialMode = searchParams.get('mode') === 'practice' ? 'practice' : 'view';
    const [mode, setMode] = useState<'view' | 'practice'>(initialMode);

    const handleOptionSelect = (optionId: string) => {
        if (mode === 'practice' && !showResult) {
            setSelectedOption(optionId);
        }
    };

    const handleCheckAnswer = () => {
        if (selectedOption) {
            setShowResult(true);
        }
    };

    const handleTryAgain = () => {
        setSelectedOption(null);
        setShowResult(false);
    };

    const isCorrect = selectedOption === questionData.correctAnswer;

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

    const diffColors = getDifficultyColor(questionData.difficulty);

    return (
        <div className="min-h-screen flex" style={{ backgroundColor: '#f9fafb', fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif" }}>

            {/* Sidebar */}
            <StudentSidebar />

            {/* Main Content */}
            <main className="flex-1 p-8 overflow-auto">
                {/* Back Link */}
                <button
                    onClick={() => window.history.back()}
                    className="flex items-center gap-2 mb-6 text-sm font-medium border-none bg-transparent cursor-pointer transition-colors hover:opacity-70"
                    style={{ color: '#6b7280' }}
                >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
                    </svg>
                    Back to Question Bank
                </button>

                {/* Mode Toggle */}
                <div className="flex items-center gap-1 p-1 rounded-xl mb-6 w-fit" style={{ backgroundColor: '#f3f4f6' }}>
                    <button
                        onClick={() => {
                            setMode('view');
                            setSelectedOption(null);
                            setShowResult(false);
                        }}
                        className="px-4 py-2 rounded-lg text-sm font-medium border-none cursor-pointer transition-colors"
                        style={{
                            backgroundColor: mode === 'view' ? '#ffffff' : 'transparent',
                            color: mode === 'view' ? '#111827' : '#6b7280',
                            boxShadow: mode === 'view' ? '0 1px 3px rgba(0,0,0,0.1)' : 'none',
                        }}
                    >
                        View
                    </button>
                    <button
                        onClick={() => {
                            setMode('practice');
                            setSelectedOption(null);
                            setShowResult(false);
                        }}
                        className="px-4 py-2 rounded-lg text-sm font-medium border-none cursor-pointer transition-colors"
                        style={{
                            backgroundColor: mode === 'practice' ? '#ffffff' : 'transparent',
                            color: mode === 'practice' ? '#111827' : '#6b7280',
                            boxShadow: mode === 'practice' ? '0 1px 3px rgba(0,0,0,0.1)' : 'none',
                        }}
                    >
                        Practice
                    </button>
                </div>

                {/* Question Card */}
                <div className="bg-white rounded-2xl p-8 max-w-3xl" style={{ border: '1px solid #f3f4f6' }}>
                    {/* Header */}
                    <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-2">
                            <span
                                className="text-xs font-medium px-2.5 py-1 rounded-full"
                                style={{ backgroundColor: diffColors.bg, color: diffColors.text }}
                            >
                                {questionData.difficulty}
                            </span>
                            <span className="text-xs" style={{ color: '#9ca3af' }}>
                                {questionData.subject}
                            </span>
                        </div>
                        <button
                            className="p-1.5 rounded-lg border-none bg-transparent cursor-pointer transition-colors hover:bg-gray-50"
                            style={{ color: '#d1d5db' }}
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.208 48.208 0 0111.186 0z" />
                            </svg>
                        </button>
                    </div>

                    {/* Question */}
                    <h2 className="text-lg font-semibold mb-8 leading-relaxed" style={{ color: '#111827' }}>
                        {questionData.question}
                    </h2>

                    {/* Options */}
                    <div className="space-y-3 mb-8">
                        {questionData.options.map((option) => {
                            let borderColor = '#e5e7eb';
                            let bgColor = '#ffffff';
                            let textColor = '#374151';

                            if (mode === 'practice') {
                                if (showResult) {
                                    if (option.id === questionData.correctAnswer) {
                                        borderColor = '#10b981';
                                        bgColor = '#ecfdf5';
                                        textColor = '#059669';
                                    } else if (option.id === selectedOption && option.id !== questionData.correctAnswer) {
                                        borderColor = '#ef4444';
                                        bgColor = '#fef2f2';
                                        textColor = '#dc2626';
                                    }
                                } else if (selectedOption === option.id) {
                                    borderColor = '#4f46e5';
                                    bgColor = '#eef2ff';
                                    textColor = '#4f46e5';
                                }
                            }

                            return (
                                <label
                                    key={option.id}
                                    className="flex items-start gap-3 p-4 rounded-xl cursor-pointer transition-colors"
                                    style={{
                                        border: `1px solid ${borderColor}`,
                                        backgroundColor: bgColor,
                                    }}
                                    onClick={() => handleOptionSelect(option.id)}
                                >
                                    <div
                                        className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 text-xs font-bold"
                                        style={{
                                            border: `2px solid ${selectedOption === option.id || (showResult && option.id === questionData.correctAnswer) ? borderColor : '#d1d5db'}`,
                                            backgroundColor: selectedOption === option.id || (showResult && option.id === questionData.correctAnswer) ? borderColor : 'transparent',
                                            color: selectedOption === option.id || (showResult && option.id === questionData.correctAnswer) ? '#ffffff' : '#9ca3af',
                                        }}
                                    >
                                        {option.id}
                                    </div>
                                    <span className="text-sm leading-relaxed" style={{ color: textColor }}>
                                        {option.text}
                                    </span>
                                </label>
                            );
                        })}
                    </div>

                    {/* Practice Actions */}
                    {mode === 'practice' && (
                        <div className="flex items-center gap-3">
                            {!showResult ? (
                                <button
                                    onClick={handleCheckAnswer}
                                    disabled={!selectedOption}
                                    className="px-6 py-2.5 rounded-xl text-sm font-medium border-none cursor-pointer transition-colors"
                                    style={{
                                        backgroundColor: selectedOption ? '#4f46e5' : '#e5e7eb',
                                        color: selectedOption ? '#ffffff' : '#9ca3af',
                                    }}
                                >
                                    Check Answer
                                </button>
                            ) : (
                                <>
                                    <div className="flex items-center gap-2">
                                        {isCorrect ? (
                                            <>
                                                <div className="w-6 h-6 rounded-full flex items-center justify-center" style={{ backgroundColor: '#10b981' }}>
                                                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                                                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                                                    </svg>
                                                </div>
                                                <span className="text-sm font-medium" style={{ color: '#059669' }}>Correct!</span>
                                            </>
                                        ) : (
                                            <>
                                                <div className="w-6 h-6 rounded-full flex items-center justify-center" style={{ backgroundColor: '#ef4444' }}>
                                                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                                                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                                                    </svg>
                                                </div>
                                                <span className="text-sm font-medium" style={{ color: '#dc2626' }}>Incorrect</span>
                                            </>
                                        )}
                                    </div>
                                    <button
                                        onClick={handleTryAgain}
                                        className="ml-auto px-6 py-2.5 rounded-xl text-sm font-medium border-none cursor-pointer transition-colors"
                                        style={{ backgroundColor: '#f3f4f6', color: '#374151' }}
                                    >
                                        Try Again
                                    </button>
                                </>
                            )}
                        </div>
                    )}

                    {/* Explanation (View mode or after Practice result) */}
                    {(mode === 'view' || showResult) && (
                        <div className="mt-6 p-5 rounded-xl" style={{ backgroundColor: '#f9fafb', border: '1px solid #f3f4f6' }}>
                            <h3 className="text-sm font-semibold mb-2" style={{ color: '#111827' }}>
                                {mode === 'practice' ? 'Explanation' : 'Answer & Explanation'}
                            </h3>
                            <p className="text-sm leading-relaxed" style={{ color: '#6b7280' }}>
                                <span className="font-medium" style={{ color: '#111827' }}>
                                    Correct Answer: {questionData.correctAnswer}
                                </span>
                                {' — '}
                                {questionData.explanation}
                            </p>
                        </div>
                    )}
                </div>

                {/* Navigation */}
                <div className="flex items-center justify-between max-w-3xl mt-6">
                    <button
                        className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium border-none bg-transparent cursor-pointer transition-colors hover:bg-white"
                        style={{ color: '#6b7280' }}
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                        </svg>
                        Previous
                    </button>
                    <button
                        className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium border-none bg-transparent cursor-pointer transition-colors hover:bg-white"
                        style={{ color: '#6b7280' }}
                    >
                        Next
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                        </svg>
                    </button>
                </div>
            </main>
        </div>
    );
}