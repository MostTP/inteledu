import React, { useState, useRef, useCallback } from 'react';
import StudentSidebar from '../Components/StudentSidebar';

export default function SummarizerPage() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [isDragging, setIsDragging] = useState(false);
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
      // Handle file upload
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

  const canSummarize = title.trim().length > 0 && content.trim().length > 0;

  return (
    <div className="min-h-screen flex" style={{ backgroundColor: '#f9fafb', fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif" }}>
      
      {/* Sidebar */}
      <StudentSidebar />

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold mb-1" style={{ color: '#111827' }}>Upload & Summarize</h1>
          <p className="text-sm" style={{ color: '#6b7280' }}>
            Drop a PDF, syllabus, or document and let AI extract key concepts and generate a summary
          </p>
        </div>

        {/* File Upload Zone */}
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={handleFileSelect}
          className="cursor-pointer transition-colors"
          style={{
            border: `2px dashed ${isDragging ? '#4f46e5' : '#d1d5db'}`,
            borderRadius: '16px',
            padding: '48px 24px',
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

        {/* Title Input */}
        <div className="mt-6">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Summary title (e.g., Quantum Computing Overview)"
            className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-colors"
            style={{
              backgroundColor: '#f3f4f6',
              border: '1px solid #e5e7eb',
              color: '#111827',
            }}
          />
        </div>

        {/* Content Textarea */}
        <div className="mt-6">
          <h2 className="text-base font-semibold mb-3" style={{ color: '#111827' }}>
            Content to Summarize
          </h2>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Paste your text, lecture notes, or articles content here...."
            rows={8}
            className="w-full px-4 py-3 rounded-xl text-sm outline-none resize-none transition-colors"
            style={{
              backgroundColor: '#f3f4f6',
              border: '1px solid #e5e7eb',
              color: '#111827',
            }}
          />
        </div>

        {/* Summarize Button */}
        <div className="mt-6">
          <button
            disabled={!canSummarize}
            className="w-full py-3.5 rounded-xl text-sm font-medium border-none cursor-pointer transition-colors"
            style={{
              backgroundColor: canSummarize ? '#4f46e5' : '#e5e7eb',
              color: canSummarize ? '#ffffff' : '#9ca3af',
            }}
          >
            Enter a title and content to summarize
          </button>
        </div>
      </main>
    </div>
  );
}