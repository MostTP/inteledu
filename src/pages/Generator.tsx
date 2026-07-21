// src/pages/QuizGeneratorPage.tsx
import React, { useState, useRef, useCallback, useEffect } from 'react';
import StudentSidebar from '../Components/StudentSidebar';
import { useDocuments } from '../hooks/useDocuments';
import { useQuestions } from '../hooks/useQuestions';
import type { GenerateQuizRequest, FrontendQuestionFormat, Question } from '../api/questions';

type Difficulty = 'easy' | 'medium' | 'hard';

const steps = [
  { number: 1, label: 'Configure' },
  { number: 2, label: 'Generate' },
  { number: 3, label: 'Review & Edit' },
  { number: 4, label: 'Publish' },
];

const formatMap: Record<string, FrontendQuestionFormat> = {
  'Multiple Choice': 'multiple-choice',
  'Theory / Essay': 'theory',
  'Fill-in-the-blanks': 'fill-in-the-blanks',
};

export default function QuizGeneratorPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [difficulty, setDifficulty] = useState<Difficulty>('easy');
  const [selectedFormats, setSelectedFormats] = useState<FrontendQuestionFormat[]>(['multiple-choice']);
  const [numQuestions, setNumQuestions] = useState(30);
  const [isDragging, setIsDragging] = useState(false);
  const [selectedDocument, setSelectedDocument] = useState<number | null>(null);
  const [topic, setTopic] = useState('');
  const [generateError, setGenerateError] = useState('');
  const [editingQuestion, setEditingQuestion] = useState<number | null>(null);
  const [editForm, setEditForm] = useState<Partial<Question>>({});
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const { documents, isLoading: docsLoading, uploadDocument } = useDocuments();
  const { 
    questions: generatedQuestions, 
    isGenerating, 
    generateQuiz, 
    updateQuestion, 
    deleteQuestion, 
    approveQuestion,
    error: hookError 
  } = useQuestions();

  // Sync hook errors
  useEffect(() => {
    if (hookError) setGenerateError(hookError);
  }, [hookError]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback(async (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      try {
        await uploadDocument(files[0]);
      } catch (err) {
        setGenerateError(err instanceof Error ? err.message : 'Upload failed');
      }
    }
  }, [uploadDocument]);

  const handleFileSelect = useCallback(() => {
    fileInputRef.current?.click();
  }, []);

  const handleFileChange = useCallback(async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      try {
        await uploadDocument(file);
      } catch (err) {
        setGenerateError(err instanceof Error ? err.message : 'Upload failed');
      }
    }
  }, [uploadDocument]);

  const toggleFormat = (format: FrontendQuestionFormat) => {
    setSelectedFormats(prev => 
      prev.includes(format) 
        ? prev.filter(f => f !== format)
        : [...prev, format]
    );
  };

  const incrementQuestions = () => setNumQuestions(p => Math.min(p + 1, 50));
  const decrementQuestions = () => setNumQuestions(p => Math.max(p - 1, 5));

  const handleGenerate = async () => {
    if (selectedFormats.length === 0) {
      setGenerateError('Please select at least one question format');
      return;
    }
    if (!topic.trim() && selectedDocument === null) {
      setGenerateError('Please enter a topic or select a document');
      return;
    }

    setGenerateError('');
    setCurrentStep(2);

    try {
      const requestData: GenerateQuizRequest = {
        difficulty,
        question_types: selectedFormats,
        num_questions: numQuestions,
        ...(selectedDocument ? { document_id: selectedDocument } : {}),
        ...(topic.trim() ? { topic: topic.trim() } : {}),
      };

      await generateQuiz(requestData);
      setCurrentStep(3);
    } catch (err) {
      setGenerateError(err instanceof Error ? err.message : 'Generation failed');
      setCurrentStep(1);
    }
  };

  const handleEditStart = (q: Question) => {
    setEditingQuestion(q.id);
    setEditForm({
      question_stem: q.question_stem,
      correct_answer: q.correct_answer,
      explanation: q.explanation,
      difficulty: q.difficulty,
    });
  };

  const handleEditSave = async (id: number) => {
    await updateQuestion(id, editForm);
    setEditingQuestion(null);
    setEditForm({});
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('Are you sure you want to delete this question?')) {
      await deleteQuestion(id);
    }
  };

  const handleApprove = async (id: number) => {
    await approveQuestion(id);
  };

  const handlePublish = () => {
    setCurrentStep(4);
  };

  const canGenerate = (topic.trim().length > 0 || selectedDocument !== null) && selectedFormats.length > 0;

  // ─── Loading Overlay ──────────────────────────────────────
  const LoadingOverlay = () => (
    <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ backgroundColor: 'rgba(255,255,255,0.95)' }}>
      <div className="text-center">
        <div className="relative w-16 h-16 mx-auto mb-4">
          <div className="absolute inset-0 rounded-full border-4" style={{ borderColor: '#e5e7eb' }} />
          <div className="absolute inset-0 rounded-full border-4 border-t-transparent animate-spin" style={{ borderColor: '#4f46e5', borderTopColor: 'transparent' }} />
        </div>
        <p className="text-lg font-semibold mb-1" style={{ color: '#111827' }}>Generating your quiz...</p>
        <p className="text-sm" style={{ color: '#6b7280' }}>This may take a few moments</p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex" style={{ backgroundColor: '#f9fafb', fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif" }}>
      
      {isGenerating && <LoadingOverlay />}

      <StudentSidebar />

      <main className="flex-1 p-6 lg:p-8 overflow-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold mb-1" style={{ color: '#111827' }}>Question Generator</h1>
          <p className="text-sm" style={{ color: '#6b7280' }}>
            Upload a syllabus or select a material, and let AI create tailored questions.
          </p>
        </div>

        {/* Stepper */}
        <div className="flex items-center gap-2 mb-8 overflow-x-auto pb-2">
          {steps.map((step, index) => (
            <React.Fragment key={step.number}>
              <div
                className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap"
                style={{
                  backgroundColor: step.number === currentStep ? '#4f46e5' : step.number < currentStep ? '#ecfdf5' : '#f3f4f6',
                  color: step.number === currentStep ? '#ffffff' : step.number < currentStep ? '#059669' : '#9ca3af',
                }}
              >
                <span className="flex items-center justify-center w-5 h-5 rounded-full text-xs font-bold"
                  style={{
                    backgroundColor: step.number === currentStep ? 'rgba(255,255,255,0.2)' : 'transparent',
                  }}
                >
                  {step.number < currentStep ? '✓' : step.number}
                </span>
                <span>{step.label}</span>
              </div>
              {index < steps.length - 1 && (
                <div className="w-6 h-px flex-shrink-0" style={{ backgroundColor: step.number < currentStep ? '#10b981' : '#e5e7eb' }} />
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Error Alert */}
        {generateError && (
          <div className="mb-6 p-4 rounded-xl text-sm flex items-start gap-3" style={{ backgroundColor: '#fef2f2', color: '#dc2626', border: '1px solid #fecaca' }}>
            <svg className="w-5 h-5 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
            </svg>
            <span>{generateError}</span>
            <button onClick={() => setGenerateError('')} className="ml-auto text-xs font-medium hover:underline">Dismiss</button>
          </div>
        )}

        {/* ─── STEP 1: CONFIGURE ─────────────────────────────── */}
        {currentStep === 1 && (
          <div className="space-y-6">
            
            {/* File Upload Zone */}
            <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              onClick={handleFileSelect}
              className="cursor-pointer transition-all duration-200"
              style={{
                border: `2px dashed ${isDragging ? '#4f46e5' : '#d1d5db'}`,
                borderRadius: '16px',
                padding: '48px 24px',
                textAlign: 'center',
                backgroundColor: isDragging ? '#eef2ff' : '#ffffff',
              }}
            >
              <input type="file" ref={fileInputRef} onChange={handleFileChange} accept=".pdf,.doc,.docx,.ppt,.pptx,.txt" className="hidden" />
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4" style={{ backgroundColor: '#f3f4f6' }}>
                <svg className="w-6 h-6" fill="none" stroke="#6b7280" viewBox="0 0 24 24" strokeWidth="1.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 16.5V9.75m0 0l3 3m-3-3l-3 3M6.75 19.5a4.5 4.5 0 01-1.41-8.775 5.25 5.25 0 0110.233-2.33 3 3 0 013.758 3.848A3.752 3.752 0 0118 19.5H6.75z" />
                </svg>
              </div>
              <p className="text-base font-medium mb-1" style={{ color: '#111827' }}>Drag & drop your file here</p>
              <p className="text-sm mb-2" style={{ color: '#6b7280' }}>or click to browse from your computer</p>
              <p className="text-xs" style={{ color: '#9ca3af' }}>Supports PDF, Word, PowerPoint, and text files up to 50MB</p>
            </div>

            {/* Document Selector */}
            {documents.length > 0 && (
              <div className="bg-white rounded-2xl p-6" style={{ border: '1px solid #f3f4f6' }}>
                <h3 className="text-sm font-semibold mb-3" style={{ color: '#111827' }}>Or select from your documents</h3>
                <div className="space-y-2 max-h-48 overflow-y-auto">
                  {documents.map((doc) => (
                    <label
                      key={doc.id}
                      className="flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer transition-all"
                      style={{
                        border: `1px solid ${selectedDocument === doc.id ? '#4f46e5' : '#e5e7eb'}`,
                        backgroundColor: selectedDocument === doc.id ? '#eef2ff' : '#ffffff',
                      }}
                    >
                      <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0" 
                        style={{ border: `2px solid ${selectedDocument === doc.id ? '#4f46e5' : '#d1d5db'}` }}>
                        {selectedDocument === doc.id && <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: '#4f46e5' }} />}
                      </div>
                      <input
                        type="radio"
                        name="document"
                        checked={selectedDocument === doc.id}
                        onChange={() => { setSelectedDocument(doc.id); setTopic(''); }}
                        className="hidden"
                      />
                      <div className="flex-1 min-w-0">
                        <span className="text-sm font-medium truncate block" style={{ color: selectedDocument === doc.id ? '#4f46e5' : '#374151' }}>
                          {doc.file_name}
                        </span>
                        <span className="text-xs" style={{ color: '#9ca3af' }}>{doc.word_count?.toLocaleString()} words</span>
                      </div>
                    </label>
                  ))}
                </div>
              </div>
            )}

            {/* Settings Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              {/* Difficulty */}
              <div className="bg-white rounded-2xl p-6" style={{ border: '1px solid #f3f4f6' }}>
                <h3 className="text-sm font-semibold mb-4" style={{ color: '#111827' }}>Difficulty</h3>
                <div className="space-y-2">
                  {(['easy', 'medium', 'hard'] as Difficulty[]).map((level) => (
                    <label key={level} 
                      className="flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer transition-all"
                      style={{ 
                        border: `1px solid ${difficulty === level ? '#4f46e5' : '#e5e7eb'}`, 
                        backgroundColor: difficulty === level ? '#eef2ff' : '#ffffff' 
                      }}>
                      <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0" 
                        style={{ border: `2px solid ${difficulty === level ? '#4f46e5' : '#d1d5db'}` }}>
                        {difficulty === level && <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: '#4f46e5' }} />}
                      </div>
                      <input type="radio" name="difficulty" value={level} checked={difficulty === level} 
                        onChange={() => setDifficulty(level)} className="hidden" />
                      <span className="text-sm font-medium capitalize" style={{ color: difficulty === level ? '#4f46e5' : '#374151' }}>{level}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Question Format (Multi-select) */}
              <div className="bg-white rounded-2xl p-6" style={{ border: '1px solid #f3f4f6' }}>
                <h3 className="text-sm font-semibold mb-4" style={{ color: '#111827' }}>Question Format</h3>
                <div className="space-y-2">
                  {(['Multiple Choice', 'Theory / Essay', 'Fill-in-the-blanks'] as const).map((label) => {
                    const value = formatMap[label];
                    const isSelected = selectedFormats.includes(value);
                    return (
                      <label key={value} 
                        className="flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer transition-all"
                        style={{ 
                          border: `1px solid ${isSelected ? '#4f46e5' : '#e5e7eb'}`, 
                          backgroundColor: isSelected ? '#eef2ff' : '#ffffff' 
                        }}>
                        <div className="w-5 h-5 rounded flex items-center justify-center flex-shrink-0 transition-all"
                          style={{ 
                            border: `2px solid ${isSelected ? '#4f46e5' : '#d1d5db'}`,
                            backgroundColor: isSelected ? '#4f46e5' : 'transparent'
                          }}>
                          {isSelected && (
                            <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="3">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                            </svg>
                          )}
                        </div>
                        <input type="checkbox" checked={isSelected} 
                          onChange={() => toggleFormat(value)} className="hidden" />
                        <span className="text-sm font-medium" style={{ color: isSelected ? '#4f46e5' : '#374151' }}>{label}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Number of Questions */}
              <div className="bg-white rounded-2xl p-6" style={{ border: '1px solid #f3f4f6' }}>
                <h3 className="text-sm font-semibold mb-4" style={{ color: '#111827' }}>Number of Questions</h3>
                <div className="flex items-center gap-3 mb-4">
                  <button onClick={decrementQuestions} 
                    className="w-10 h-10 rounded-lg flex items-center justify-center border-none cursor-pointer text-lg font-medium transition-colors hover:bg-gray-200"
                    style={{ backgroundColor: '#f3f4f6', color: '#6b7280' }}>−</button>
                  <span className="text-2xl font-bold w-12 text-center" style={{ color: '#111827' }}>{numQuestions}</span>
                  <button onClick={incrementQuestions} 
                    className="w-10 h-10 rounded-lg flex items-center justify-center border-none cursor-pointer text-lg font-medium transition-colors hover:bg-gray-200"
                    style={{ backgroundColor: '#f3f4f6', color: '#6b7280' }}>+</button>
                </div>
                <div className="relative pt-2">
                  <input 
                    type="range" 
                    min={5} 
                    max={50} 
                    value={numQuestions} 
                    onChange={(e) => setNumQuestions(Number(e.target.value))} 
                    className="w-full h-2 rounded-lg appearance-none cursor-pointer"
                    style={{ 
                      background: `linear-gradient(to right, #4f46e5 0%, #4f46e5 ${((numQuestions - 5) / 45) * 100}%, #e5e7eb ${((numQuestions - 5) / 45) * 100}%, #e5e7eb 100%)` 
                    }} 
                  />
                  <div className="flex justify-between mt-2">
                    <span className="text-xs" style={{ color: '#9ca3af' }}>5</span>
                    <span className="text-xs" style={{ color: '#9ca3af' }}>50</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Generate Button */}
            <button
              onClick={handleGenerate}
              disabled={!canGenerate || isGenerating}
              className="w-full py-4 rounded-xl text-sm font-medium border-none cursor-pointer transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg"
              style={{ backgroundColor: canGenerate ? '#4f46e5' : '#e5e7eb', color: canGenerate ? '#ffffff' : '#6b7280' }}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
              </svg>
              {isGenerating ? 'Generating...' : 'Generate Questions'}
            </button>
          </div>
        )}

        {/* ─── STEP 3: REVIEW & EDIT ─────────────────────────── */}
        {currentStep === 3 && generatedQuestions && (
          <div>
            <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
              <div>
                <h2 className="text-lg font-semibold" style={{ color: '#111827' }}>Review Generated Questions</h2>
                <p className="text-sm" style={{ color: '#6b7280' }}>{generatedQuestions.length} questions generated</p>
              </div>
              <div className="flex items-center gap-3">
                <button onClick={() => setCurrentStep(1)} 
                  className="px-4 py-2 rounded-xl text-sm font-medium border-none cursor-pointer transition-colors hover:bg-gray-200"
                  style={{ backgroundColor: '#f3f4f6', color: '#374151' }}>Back to Configure</button>
                <button onClick={handlePublish} 
                  className="px-4 py-2 rounded-xl text-sm font-medium border-none cursor-pointer transition-colors hover:shadow-md"
                  style={{ backgroundColor: '#4f46e5', color: '#ffffff' }}>Publish Quiz</button>
              </div>
            </div>

            <div className="space-y-4">
              {generatedQuestions.map((q, index) => (
                <div key={q.id} className="bg-white rounded-2xl overflow-hidden" style={{ border: '1px solid #f3f4f6' }}>
                  
                  {/* Question Header */}
                  <div className="flex items-start gap-4 p-6">
                    <span className="flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold" 
                      style={{ backgroundColor: '#eef2ff', color: '#4f46e5' }}>{index + 1}</span>
                    
                    <div className="flex-1 min-w-0">
                      {editingQuestion === q.id ? (
                        <div className="space-y-3">
                          <div>
                            <label className="text-xs font-medium mb-1 block" style={{ color: '#6b7280' }}>Question</label>
                            <textarea
                              value={editForm.question_stem || ''}
                              onChange={(e) => setEditForm({ ...editForm, question_stem: e.target.value })}
                              rows={2}
                              className="w-full px-3 py-2 rounded-lg text-sm outline-none"
                              style={{ border: '1px solid #e5e7eb', color: '#111827' }}
                            />
                          </div>
                          <div>
                            <label className="text-xs font-medium mb-1 block" style={{ color: '#6b7280' }}>Correct Answer</label>
                            <input
                              type="text"
                              value={editForm.correct_answer || ''}
                              onChange={(e) => setEditForm({ ...editForm, correct_answer: e.target.value })}
                              className="w-full px-3 py-2 rounded-lg text-sm outline-none"
                              style={{ border: '1px solid #e5e7eb', color: '#111827' }}
                            />
                          </div>
                          <div>
                            <label className="text-xs font-medium mb-1 block" style={{ color: '#6b7280' }}>Explanation</label>
                            <textarea
                              value={editForm.explanation || ''}
                              onChange={(e) => setEditForm({ ...editForm, explanation: e.target.value })}
                              rows={2}
                              className="w-full px-3 py-2 rounded-lg text-sm outline-none"
                              style={{ border: '1px solid #e5e7eb', color: '#111827' }}
                            />
                          </div>
                          <div className="flex items-center gap-2">
                            <button onClick={() => handleEditSave(q.id)} 
                              className="px-3 py-1.5 rounded-lg text-xs font-medium border-none cursor-pointer"
                              style={{ backgroundColor: '#4f46e5', color: '#ffffff' }}>Save</button>
                            <button onClick={() => { setEditingQuestion(null); setEditForm({}); }} 
                              className="px-3 py-1.5 rounded-lg text-xs font-medium border-none cursor-pointer"
                              style={{ backgroundColor: '#f3f4f6', color: '#374151' }}>Cancel</button>
                          </div>
                        </div>
                      ) : (
                        <>
                          <div className="flex items-start justify-between gap-4 mb-3">
                            <p className="text-sm font-medium" style={{ color: '#111827' }}>{q.question_stem}</p>
                            <div className="flex items-center gap-1 flex-shrink-0">
                              <span className="text-xs px-2 py-1 rounded-full font-medium" 
                                style={{ backgroundColor: '#eef2ff', color: '#4f46e5' }}>{q.question_type_display}</span>
                              <span className="text-xs px-2 py-1 rounded-full font-medium capitalize" 
                                style={{ backgroundColor: '#f3f4f6', color: '#6b7280' }}>{q.difficulty}</span>
                            </div>
                          </div>
                          
                          {/* Options for MCQ */}
                          {q.all_options && q.all_options.length > 0 && (
                            <div className="space-y-2 mb-3">
                              {q.all_options.map((option, optIndex) => (
                                <div key={optIndex} 
                                  className="flex items-center gap-2 px-3 py-2 rounded-lg"
                                  style={{ 
                                    backgroundColor: option === q.correct_answer ? '#ecfdf5' : '#f9fafb', 
                                    border: `1px solid ${option === q.correct_answer ? '#10b981' : '#f3f4f6'}` 
                                  }}>
                                  <span className="text-xs font-medium" 
                                    style={{ color: option === q.correct_answer ? '#059669' : '#6b7280' }}>{String.fromCharCode(65 + optIndex)}.</span>
                                  <span className="text-sm" 
                                    style={{ color: option === q.correct_answer ? '#059669' : '#374151' }}>{option}</span>
                                  {option === q.correct_answer && (
                                    <span className="ml-auto text-xs font-medium" style={{ color: '#059669' }}>Correct</span>
                                  )}
                                </div>
                              ))}
                            </div>
                          )}
                          
                          {/* Non-MCQ answer display */}
                          {(!q.all_options || q.all_options.length === 0) && (
                            <div className="mb-3 p-3 rounded-lg" style={{ backgroundColor: '#ecfdf5', border: '1px solid #a7f3d0' }}>
                              <span className="text-xs font-medium" style={{ color: '#059669' }}>Answer: </span>
                              <span className="text-sm" style={{ color: '#374151' }}>{q.correct_answer}</span>
                            </div>
                          )}

                          {q.explanation && (
                            <div className="p-3 rounded-lg" style={{ backgroundColor: '#f9fafb' }}>
                              <p className="text-xs" style={{ color: '#6b7280' }}>
                                <span className="font-medium" style={{ color: '#111827' }}>Explanation:</span> {q.explanation}
                              </p>
                            </div>
                          )}
                        </>
                      )}
                    </div>
                  </div>

                  {/* Action Bar */}
                  {editingQuestion !== q.id && (
                    <div className="flex items-center gap-2 px-6 pb-4">
                      <button onClick={() => handleEditStart(q)} 
                        className="px-3 py-1.5 rounded-lg text-xs font-medium border-none cursor-pointer transition-colors hover:bg-gray-100"
                        style={{ backgroundColor: '#f3f4f6', color: '#374151' }}>Edit</button>
                      <button onClick={() => handleApprove(q.id)} 
                        className="px-3 py-1.5 rounded-lg text-xs font-medium border-none cursor-pointer transition-colors"
                        style={{ backgroundColor: q.is_approved ? '#ecfdf5' : '#f3f4f6', color: q.is_approved ? '#059669' : '#374151' }}>
                        {q.is_approved ? '✓ Approved' : 'Approve'}
                      </button>
                      <button onClick={() => handleDelete(q.id)} 
                        className="px-3 py-1.5 rounded-lg text-xs font-medium border-none cursor-pointer transition-colors hover:bg-red-50 ml-auto"
                        style={{ backgroundColor: 'transparent', color: '#dc2626' }}>Delete</button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ─── STEP 4: PUBLISH ─────────────────────────────────── */}
        {currentStep === 4 && (
          <div className="text-center py-16">
            <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6" style={{ backgroundColor: '#ecfdf5' }}>
              <svg className="w-10 h-10" fill="none" stroke="#10b981" viewBox="0 0 24 24" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold mb-2" style={{ color: '#111827' }}>Quiz Published!</h2>
            <p className="text-sm mb-8" style={{ color: '#6b7280' }}>
              {generatedQuestions?.length || 0} questions saved to your question bank.
            </p>
            <div className="flex items-center justify-center gap-3 flex-wrap">
              <button onClick={() => { 
                setCurrentStep(1); 
                setSelectedDocument(null); 
                setTopic(''); 
                setSelectedFormats(['multiple-choice']);
                setNumQuestions(30);
              }} 
                className="px-6 py-2.5 rounded-xl text-sm font-medium border-none cursor-pointer transition-colors hover:shadow-md"
                style={{ backgroundColor: '#4f46e5', color: '#ffffff' }}>Create Another Quiz</button>
              <button onClick={() => window.location.href = '/student/question-bank'} 
                className="px-6 py-2.5 rounded-xl text-sm font-medium border-none cursor-pointer transition-colors hover:bg-gray-200"
                style={{ backgroundColor: '#f3f4f6', color: '#374151' }}>Go to Question Bank</button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}