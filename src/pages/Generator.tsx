import React, { useState, useRef, useCallback } from 'react';
import StudentSidebar from '../Components/StudentSidebar';

type Difficulty = 'easy' | 'medium' | 'hard';
type QuestionFormat = 'multiple-choice' | 'theory' | 'fill-in-the-blanks';

const steps = [
  { number: 1, label: 'Configure' },
  { number: 2, label: 'Generate' },
  { number: 3, label: 'Review & Edit' },
  { number: 4, label: 'Publish' },
];

export default function QuizGeneratorPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [difficulty, setDifficulty] = useState<Difficulty>('easy');
  const [questionFormat, setQuestionFormat] = useState<QuestionFormat>('multiple-choice');
  const [numQuestions, setNumQuestions] = useState(30);
  const [isDragging, setIsDragging] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedQuestions, setGeneratedQuestions] = useState<any[] | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      console.log('Dropped file:', files[0].name);
    }
  }, []);

  const handleFileSelect = useCallback(() => {
    fileInputRef.current?.click();
  }, []);

  const handleFileChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      console.log('Selected file:', file.name);
    }
  }, []);

  const incrementQuestions = () => setNumQuestions((prev) => Math.min(prev + 1, 50));
  const decrementQuestions = () => setNumQuestions((prev) => Math.max(prev - 1, 5));

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setNumQuestions(Number(e.target.value));
  };

  const handleGenerate = async () => {
    setIsGenerating(true);
    setCurrentStep(2);

    // Simulate API call delay
    setTimeout(() => {
      setIsGenerating(false);
      setCurrentStep(3);
      // Mock generated questions
      setGeneratedQuestions([
        {
          id: 1,
          question: 'What is the fundamental computational unit of a neural network?',
          options: ['Neuron', 'Layer', 'Weight', 'Bias'],
          correctAnswer: 'Neuron',
        },
        {
          id: 2,
          question: 'Which algorithm efficiently computes gradients by applying the chain rule backward through the network?',
          options: ['Forward Propagation', 'Backpropagation', 'Gradient Descent', 'Stochastic Gradient Descent'],
          correctAnswer: 'Backpropagation',
        },
        // Add more mock questions as needed
      ]);
    }, 3000);
  };

  const canGenerate = true; // Add your validation logic here

  // Loading overlay component
  const LoadingOverlay = () => (
    <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ backgroundColor: 'rgba(255,255,255,0.9)' }}>
      <div className="text-center">
        <div className="relative w-16 h-16 mx-auto mb-4">
          <div
            className="absolute inset-0 rounded-full border-4"
            style={{ borderColor: '#e5e7eb' }}
          />
          <div
            className="absolute inset-0 rounded-full border-4 border-t-transparent animate-spin"
            style={{ borderColor: '#4f46e5', borderTopColor: 'transparent' }}
          />
        </div>
        <p className="text-lg font-semibold mb-1" style={{ color: '#111827' }}>
          Generating your quiz...
        </p>
        <p className="text-sm" style={{ color: '#6b7280' }}>
          This may take a few moments
        </p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex" style={{ backgroundColor: '#f9fafb', fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif" }}>
      
      {/* Loading Overlay */}
      {isGenerating && <LoadingOverlay />}

      {/* Sidebar */}
      <StudentSidebar />

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold mb-1" style={{ color: '#111827' }}>Question Generator</h1>
          <p className="text-sm" style={{ color: '#6b7280' }}>
            Upload a syllabus or select a material, and let AI create tailored questions.
          </p>
        </div>

        {/* Stepper */}
        <div className="flex items-center gap-2 mb-8">
          {steps.map((step, index) => (
            <React.Fragment key={step.number}>
              <div
                className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors"
                style={{
                  backgroundColor: step.number === currentStep ? '#4f46e5' : '#f3f4f6',
                  color: step.number === currentStep ? '#ffffff' : '#9ca3af',
                }}
              >
                <span>{step.number}</span>
                <span>{step.label}</span>
              </div>
              {index < steps.length - 1 && (
                <div className="w-8 h-px" style={{ backgroundColor: '#e5e7eb' }} />
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Step 1: Configure */}
        {currentStep === 1 && (
          <>
            {/* File Upload Zone */}
            <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              onClick={handleFileSelect}
              className="cursor-pointer transition-colors mb-8"
              style={{
                border: `2px dashed ${isDragging ? '#4f46e5' : '#d1d5db'}`,
                borderRadius: '16px',
                padding: '64px 24px',
                textAlign: 'center',
                backgroundColor: isDragging ? '#eef2ff' : '#ffffff',
              }}
            >
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                accept=".pdf,.doc,.docx,.ppt,.pptx,.txt"
                className="hidden"
              />
              
              <div 
                className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4"
                style={{ backgroundColor: '#f3f4f6' }}
              >
                <svg className="w-6 h-6" fill="none" stroke="#6b7280" viewBox="0 0 24 24" strokeWidth="1.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 16.5V9.75m0 0l3 3m-3-3l-3 3M6.75 19.5a4.5 4.5 0 01-1.41-8.775 5.25 5.25 0 0110.233-2.33 3 3 0 013.758 3.848A3.752 3.752 0 0118 19.5H6.75z" />
                </svg>
              </div>

              <p className="text-base font-medium mb-1" style={{ color: '#111827' }}>
                Drag & drop your file here
              </p>
              <p className="text-sm mb-2" style={{ color: '#6b7280' }}>
                or click to browse from your computer
              </p>
              <p className="text-xs" style={{ color: '#9ca3af' }}>
                Supports PDF, Word, PowerPoint, and text files up to 50MB
              </p>
            </div>

            {/* Configuration Options */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              {/* Difficulty */}
              <div className="bg-white rounded-2xl p-6" style={{ border: '1px solid #f3f4f6' }}>
                <h3 className="text-sm font-semibold mb-4" style={{ color: '#111827' }}>Difficulty</h3>
                <div className="space-y-3">
                  {(['easy', 'medium', 'hard'] as Difficulty[]).map((level) => (
                    <label
                      key={level}
                      className="flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer transition-colors"
                      style={{
                        border: `1px solid ${difficulty === level ? '#4f46e5' : '#e5e7eb'}`,
                        backgroundColor: difficulty === level ? '#eef2ff' : '#ffffff',
                      }}
                    >
                      <div
                        className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
                        style={{
                          border: `2px solid ${difficulty === level ? '#4f46e5' : '#d1d5db'}`,
                        }}
                      >
                        {difficulty === level && (
                          <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: '#4f46e5' }} />
                        )}
                      </div>
                      <input
                        type="radio"
                        name="difficulty"
                        value={level}
                        checked={difficulty === level}
                        onChange={() => setDifficulty(level)}
                        className="hidden"
                      />
                      <span
                        className="text-sm font-medium capitalize"
                        style={{ color: difficulty === level ? '#4f46e5' : '#374151' }}
                      >
                        {level}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Question Format */}
              <div className="bg-white rounded-2xl p-6" style={{ border: '1px solid #f3f4f6' }}>
                <h3 className="text-sm font-semibold mb-4" style={{ color: '#111827' }}>Question Format</h3>
                <div className="space-y-3">
                  {([
                    { value: 'multiple-choice', label: 'Multiple Choice' },
                    { value: 'theory', label: 'Theory / Essay' },
                    { value: 'fill-in-the-blanks', label: 'Fill-in-the-blanks' },
                  ] as { value: QuestionFormat; label: string }[]).map((format) => (
                    <label
                      key={format.value}
                      className="flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer transition-colors"
                      style={{
                        border: `1px solid ${questionFormat === format.value ? '#4f46e5' : '#e5e7eb'}`,
                        backgroundColor: questionFormat === format.value ? '#eef2ff' : '#ffffff',
                      }}
                    >
                      <div
                        className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
                        style={{
                          border: `2px solid ${questionFormat === format.value ? '#4f46e5' : '#d1d5db'}`,
                        }}
                      >
                        {questionFormat === format.value && (
                          <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: '#4f46e5' }} />
                        )}
                      </div>
                      <input
                        type="radio"
                        name="questionFormat"
                        value={format.value}
                        checked={questionFormat === format.value}
                        onChange={() => setQuestionFormat(format.value)}
                        className="hidden"
                      />
                      <span
                        className="text-sm font-medium"
                        style={{ color: questionFormat === format.value ? '#4f46e5' : '#374151' }}
                      >
                        {format.label}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Number of Questions */}
              <div className="bg-white rounded-2xl p-6" style={{ border: '1px solid #f3f4f6' }}>
                <h3 className="text-sm font-semibold mb-4" style={{ color: '#111827' }}>Number of Questions</h3>
                
                <div className="flex items-center gap-3 mb-4">
                  <button
                    onClick={decrementQuestions}
                    className="w-10 h-10 rounded-lg flex items-center justify-center border-none cursor-pointer text-lg font-medium transition-colors"
                    style={{ backgroundColor: '#f3f4f6', color: '#6b7280' }}
                  >
                    −
                  </button>
                  <span className="text-2xl font-bold w-12 text-center" style={{ color: '#111827' }}>
                    {numQuestions}
                  </span>
                  <button
                    onClick={incrementQuestions}
                    className="w-10 h-10 rounded-lg flex items-center justify-center border-none cursor-pointer text-lg font-medium transition-colors"
                    style={{ backgroundColor: '#f3f4f6', color: '#6b7280' }}
                  >
                    +
                  </button>
                </div>

                {/* Slider */}
                <div className="relative pt-2">
                  <input
                    type="range"
                    min={5}
                    max={50}
                    value={numQuestions}
                    onChange={handleSliderChange}
                    className="w-full h-2 rounded-lg appearance-none cursor-pointer"
                    style={{
                      background: `linear-gradient(to right, #4f46e5 0%, #4f46e5 ${((numQuestions - 5) / (50 - 5)) * 100}%, #e5e7eb ${((numQuestions - 5) / (50 - 5)) * 100}%, #e5e7eb 100%)`,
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
              disabled={!canGenerate}
              className="w-full py-4 rounded-xl text-sm font-medium border-none cursor-pointer transition-colors flex items-center justify-center gap-2"
              style={{
                backgroundColor: canGenerate ? '#4f46e5' : '#e5e7eb',
                color: canGenerate ? '#ffffff' : '#6b7280',
              }}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
              </svg>
              Generate
            </button>
          </>
        )}

        {/* Step 3: Review & Edit */}
        {currentStep === 3 && generatedQuestions && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold" style={{ color: '#111827' }}>
                Review Generated Questions
              </h2>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setCurrentStep(1)}
                  className="px-4 py-2 rounded-xl text-sm font-medium border-none cursor-pointer transition-colors"
                  style={{ backgroundColor: '#f3f4f6', color: '#374151' }}
                >
                  Back to Configure
                </button>
                <button
                  onClick={() => setCurrentStep(4)}
                  className="px-4 py-2 rounded-xl text-sm font-medium border-none cursor-pointer transition-colors"
                  style={{ backgroundColor: '#4f46e5', color: '#ffffff' }}
                >
                  Publish Quiz
                </button>
              </div>
            </div>

            <div className="space-y-4">
              {generatedQuestions.map((q, index) => (
                <div
                  key={q.id}
                  className="bg-white rounded-2xl p-6"
                  style={{ border: '1px solid #f3f4f6' }}
                >
                  <div className="flex items-start gap-4">
                    <span
                      className="flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold"
                      style={{ backgroundColor: '#eef2ff', color: '#4f46e5' }}
                    >
                      {index + 1}
                    </span>
                    <div className="flex-1">
                      <p className="text-sm font-medium mb-3" style={{ color: '#111827' }}>
                        {q.question}
                      </p>
                      <div className="space-y-2">
                        {q.options.map((option: string, optIndex: number) => (
                          <div
                            key={optIndex}
                            className="flex items-center gap-2 px-3 py-2 rounded-lg"
                            style={{
                              backgroundColor: option === q.correctAnswer ? '#ecfdf5' : '#f9fafb',
                              border: `1px solid ${option === q.correctAnswer ? '#10b981' : '#f3f4f6'}`,
                            }}
                          >
                            <span
                              className="text-xs font-medium"
                              style={{
                                color: option === q.correctAnswer ? '#059669' : '#6b7280',
                              }}
                            >
                              {String.fromCharCode(65 + optIndex)}.
                            </span>
                            <span
                              className="text-sm"
                              style={{
                                color: option === q.correctAnswer ? '#059669' : '#374151',
                              }}
                            >
                              {option}
                            </span>
                            {option === q.correctAnswer && (
                              <span className="ml-auto text-xs font-medium" style={{ color: '#059669' }}>
                                Correct
                              </span>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Step 4: Publish */}
        {currentStep === 4 && (
          <div className="text-center py-16">
            <div
              className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6"
              style={{ backgroundColor: '#ecfdf5' }}
            >
              <svg className="w-10 h-10" fill="none" stroke="#10b981" viewBox="0 0 24 24" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold mb-2" style={{ color: '#111827' }}>
              Quiz Published!
            </h2>
            <p className="text-sm mb-8" style={{ color: '#6b7280' }}>
              Your quiz has been successfully created and saved to your library.
            </p>
            <div className="flex items-center justify-center gap-3">
              <button
                onClick={() => {
                  setCurrentStep(1);
                  setGeneratedQuestions(null);
                }}
                className="px-6 py-2.5 rounded-xl text-sm font-medium border-none cursor-pointer transition-colors"
                style={{ backgroundColor: '#4f46e5', color: '#ffffff' }}
              >
                Create Another Quiz
              </button>
              <button
                onClick={() => window.location.href = '/student/question-bank'}
                className="px-6 py-2.5 rounded-xl text-sm font-medium border-none cursor-pointer transition-colors"
                style={{ backgroundColor: '#f3f4f6', color: '#374151' }}
              >
                Go to Question Bank
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}