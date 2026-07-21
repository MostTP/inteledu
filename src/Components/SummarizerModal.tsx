import React, { useState, useRef, useCallback, useEffect } from 'react';
import { useDocuments } from '../hooks/useDocuments';
import { useSummarize } from '../hooks/useSummarize';

interface SummarizerModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialContent?: string;
  initialTitle?: string;
}

export default function SummarizerModal({
  isOpen,
  onClose,
  initialContent = '',
  initialTitle = '',
}: SummarizerModalProps) {
  const [title, setTitle] = useState(initialTitle);
  const [content, setContent] = useState(initialContent);
  const [summaryType, setSummaryType] = useState<'extractive' | 'abstractive'>('abstractive');
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');
  const [uploadSuccess, setUploadSuccess] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const { uploadDocument } = useDocuments();
  const { generateSummary, summary, isLoading: isSummarizing, error: summaryError, reset } = useSummarize();

  useEffect(() => {
    if (isOpen) {
      setTitle(initialTitle);
      setContent(initialContent);
      setSummaryType('abstractive');
      setUploadError('');
      setUploadSuccess('');
      reset();
    }
  }, [isOpen, initialContent, initialTitle, reset]);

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
    if (files.length > 0) await handleFileUpload(files[0]);
  }, []);

  const handleFileSelect = useCallback(() => fileInputRef.current?.click(), []);
  const handleFileChange = useCallback(async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) await handleFileUpload(file);
  }, []);

  const handleFileUpload = async (file: File) => {
    setIsUploading(true);
    setUploadError('');
    setUploadSuccess('');
    try {
      await uploadDocument(file);
      setUploadSuccess(`"${file.name}" uploaded successfully!`);
      if (!title) setTitle(file.name.replace(/\.[^/.]+$/, ''));
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : 'Upload failed');
    } finally {
      setIsUploading(false);
    }
  };

  const handleSummarize = async () => {
    if (!content.trim()) return;
    await generateSummary({ 
      title: title.trim() || 'Untitled', 
      content: content.trim(),
      summary_type: summaryType,
      max_length: 512,
      min_length: 100,
    });
  };

  const handleClose = () => {
    setTitle('');
    setContent('');
    setSummaryType('abstractive');
    setUploadError('');
    setUploadSuccess('');
    reset();
    onClose();
  };

  const handleDownload = () => {
    if (!summary?.summary?.summary_text) return;
    
    const blob = new Blob([summary.summary.summary_text], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = window.document.createElement('a');
    a.href = url;
    a.download = `${title || 'summary'}.txt`;
    window.document.body.appendChild(a);
    a.click();
    window.document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  };

  const canSummarize = content.trim().length > 0 && !isSummarizing;
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
      <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto" style={{ boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)' }}>
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4" style={{ borderBottom: '1px solid #f3f4f6' }}>
          <h2 className="text-lg font-semibold" style={{ color: '#111827' }}>AI Summarizer</h2>
          <button
            onClick={handleClose}
            className="w-8 h-8 rounded-lg flex items-center justify-center border-none bg-transparent cursor-pointer transition-colors hover:bg-gray-100"
            style={{ color: '#6b7280' }}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Body */}
        <div className="p-6">
          {/* Alerts */}
          {uploadError && (
            <div className="mb-4 p-3 rounded-xl text-sm" style={{ backgroundColor: '#fef2f2', color: '#dc2626', border: '1px solid #fecaca' }}>
              {uploadError}
            </div>
          )}
          {uploadSuccess && (
            <div className="mb-4 p-3 rounded-xl text-sm" style={{ backgroundColor: '#ecfdf5', color: '#059669', border: '1px solid #a7f3d0' }}>
              {uploadSuccess}
            </div>
          )}
          {summaryError && (
            <div className="mb-4 p-3 rounded-xl text-sm" style={{ backgroundColor: '#fef2f2', color: '#dc2626', border: '1px solid #fecaca' }}>
              {summaryError}
            </div>
          )}

          {/* File Upload Zone */}
          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={!isUploading ? handleFileSelect : undefined}
            className={`cursor-pointer transition-colors mb-6 ${isUploading ? 'opacity-50 pointer-events-none' : ''}`}
            style={{
              border: `2px dashed ${isDragging ? '#4f46e5' : '#d1d5db'}`,
              borderRadius: '12px',
              padding: '32px 24px',
              textAlign: 'center',
              backgroundColor: isDragging ? '#eef2ff' : '#f9fafb',
            }}
          >
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              accept=".pdf,.doc,.docx,.ppt,.pptx,.txt,.py,.js,.java"
              className="hidden"
            />
            <div className="w-10 h-10 rounded-lg flex items-center justify-center mx-auto mb-3" style={{ backgroundColor: '#f3f4f6' }}>
              {isUploading ? (
                <div className="w-5 h-5 border-2 border-t-transparent border-indigo-500 rounded-full animate-spin" />
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="#6b7280" viewBox="0 0 24 24" strokeWidth="1.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 16.5V9.75m0 0l3 3m-3-3l-3 3M6.75 19.5a4.5 4.5 0 01-1.41-8.775 5.25 5.25 0 0110.233-2.33 3 3 0 013.758 3.848A3.752 3.752 0 0118 19.5H6.75z" />
                </svg>
              )}
            </div>
            <p className="text-sm font-medium mb-1" style={{ color: '#111827' }}>
              {isUploading ? 'Uploading...' : 'Drop a file or click to upload'}
            </p>
            <p className="text-xs" style={{ color: '#9ca3af' }}>PDF, Word, PowerPoint, code files</p>
          </div>

          {/* Summary Type Toggle */}
          <div className="flex gap-2 mb-4">
            <button
              onClick={() => setSummaryType('extractive')}
              className="flex-1 py-2 rounded-lg text-sm font-medium border-none cursor-pointer transition-colors"
              style={{
                backgroundColor: summaryType === 'extractive' ? '#4f46e5' : '#f3f4f6',
                color: summaryType === 'extractive' ? '#ffffff' : '#6b7280',
              }}
            >
              Extractive
            </button>
            <button
              onClick={() => setSummaryType('abstractive')}
              className="flex-1 py-2 rounded-lg text-sm font-medium border-none cursor-pointer transition-colors"
              style={{
                backgroundColor: summaryType === 'abstractive' ? '#4f46e5' : '#f3f4f6',
                color: summaryType === 'abstractive' ? '#ffffff' : '#6b7280',
              }}
            >
              Abstractive
            </button>
          </div>

          {/* Title Input */}
          <div className="mb-4">
            <label className="block text-sm font-medium mb-2" style={{ color: '#111827' }}>Title (optional)</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Neural Networks Overview"
              className="w-full px-4 py-3 rounded-xl text-sm outline-none"
              style={{ border: '1px solid #e5e7eb', color: '#111827' }}
            />
          </div>

          {/* Content Textarea */}
          <div className="mb-4">
            <label className="block text-sm font-medium mb-2" style={{ color: '#111827' }}>Content to Summarize</label>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Paste your text, lecture notes, or article content here..."
              rows={6}
              className="w-full px-4 py-3 rounded-xl text-sm outline-none resize-none"
              style={{ border: '1px solid #e5e7eb', color: '#111827' }}
            />
          </div>

          {/* Generated Summary */}
          {summary?.summary && (
            <div className="mb-4 p-4 rounded-xl" style={{ backgroundColor: '#f9fafb', border: '1px solid #e5e7eb' }}>
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-semibold" style={{ color: '#111827' }}>Generated Summary</h3>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-medium px-2 py-0.5 rounded-full" style={{ backgroundColor: '#dbeafe', color: '#1e40af' }}>
                    {summary.summary.summary_type === 'abstractive' ? 'Abstractive' : 'Extractive'}
                  </span>
                  <button onClick={handleDownload} className="text-xs font-medium border-none bg-transparent cursor-pointer" style={{ color: '#4f46e5' }}>
                    Download
                  </button>
                </div>
              </div>
              <p className="text-sm leading-relaxed whitespace-pre-wrap" style={{ color: '#374151' }}>
                {summary.summary.summary_text}
              </p>
              <div className="mt-3 flex items-center gap-4 text-xs" style={{ color: '#9ca3af' }}>
                <span>{summary.summary.original_word_count?.toLocaleString()} → {summary.summary.summary_word_count?.toLocaleString()} words</span>
                <span>{(summary.summary.compression_ratio * 100).toFixed(1)}% of original</span>
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex items-center justify-end gap-3">
            <button
              onClick={handleClose}
              className="px-4 py-2.5 rounded-xl text-sm font-medium border-none cursor-pointer transition-colors"
              style={{ backgroundColor: '#f3f4f6', color: '#374151' }}
            >
              Close
            </button>
            <button
              onClick={handleSummarize}
              disabled={!canSummarize}
              className="px-6 py-2.5 rounded-xl text-sm font-medium border-none cursor-pointer transition-colors disabled:opacity-50 flex items-center gap-2"
              style={{ backgroundColor: canSummarize ? '#4f46e5' : '#e5e7eb', color: canSummarize ? '#ffffff' : '#9ca3af' }}
            >
              {isSummarizing ? (
                <>
                  <div className="w-4 h-4 border-2 border-t-transparent border-white rounded-full animate-spin" />
                  Summarizing...
                </>
              ) : (
                <>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
                  </svg>
                  Generate Summary
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}