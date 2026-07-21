// src/pages/DocumentDetailPage.tsx
import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import StudentSidebar from '../Components/StudentSidebar';
import { api } from '../api/client';
import { useSummarize } from '../hooks/useSummarize';

interface DocDetail {
  id: number;
  file_name: string;
  file_type: string;
  word_count: number;
  is_processed: boolean;
  created_at: string;
}

interface SummaryData {
  id: number;
  user: number;
  user_username: string;
  document: number;
  document_name: string;
  summary_text: string;
  summary_type: string;
  original_word_count: number;
  summary_word_count: number;
  compression_ratio: number;
  created_at: string;
}

export default function DocumentDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [doc, setDoc] = useState<DocDetail | null>(null);
  const [summaries, setSummaries] = useState<SummaryData[]>([]);
  const [activeSummary, setActiveSummary] = useState<SummaryData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [pageError, setPageError] = useState('');
  
  const { generateSummary, isLoading: isGenerating, error: genError } = useSummarize();

  useEffect(() => {
    loadDocumentAndSummaries();
  }, [id]);

  const loadDocumentAndSummaries = async () => {
    if (!id) return;
    setIsLoading(true);
    setPageError('');
    try {
      // Fetch document metadata
      const docData = await api.get<DocDetail>(`/documents/${id}/`);
      setDoc(docData);
      
      // Fetch existing summaries for this document
      const summariesRes = await api.get<{
        document: string;
        count: number;
        summaries: SummaryData[];
      }>(`/summarize/document/${id}/`);
      
      setSummaries(summariesRes.summaries);
      
      if (summariesRes.summaries.length > 0) {
        setActiveSummary(summariesRes.summaries[0]);
      }
    } catch (err) {
      setPageError(err instanceof Error ? err.message : 'Failed to load document');
    } finally {
      setIsLoading(false);
    }
  };

  const handleGenerateSummary = async () => {
    if (!id) return;
    
    try {
      const response = await generateSummary({
        document_id: parseInt(id),
        summary_type: 'extractive',
      });
      
      // Add new summary to list and make it active
      setSummaries(prev => [response.summary, ...prev]);
      setActiveSummary(response.summary);
    } catch (err) {
      console.error('Failed to generate summary:', err);
    }
  };

  const handleDownload = () => {
    if (!activeSummary?.summary_text || !doc) return;
    
    const blob = new Blob([activeSummary.summary_text], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = window.document.createElement('a');
    a.href = url;
    a.download = `${doc.file_name.replace(/\.[^/.]+$/, '')}_extractive_summary.txt`;
    window.document.body.appendChild(a);
    a.click();
    window.document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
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

  if (pageError || !doc) {
    return (
      <div className="min-h-screen flex" style={{ backgroundColor: '#f9fafb' }}>
        <StudentSidebar />
        <main className="flex-1 p-8">
          <div className="bg-white rounded-2xl p-8 text-center" style={{ border: '1px solid #f3f4f6' }}>
            <p className="text-sm" style={{ color: '#dc2626' }}>{pageError || 'Document not found'}</p>
            <Link to="/student/dashboard" className="mt-4 inline-block text-sm font-medium" style={{ color: '#4f46e5' }}>
              ← Back to Dashboard
            </Link>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex" style={{ backgroundColor: '#f9fafb', fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif" }}>
      <StudentSidebar />

      <main className="flex-1 p-6 lg:p-8 overflow-auto">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 mb-6 text-sm">
          <Link to="/student/dashboard" className="no-underline transition-colors hover:underline" style={{ color: '#6b7280' }}>
            Dashboard
          </Link>
          <span style={{ color: '#9ca3af' }}>/</span>
          <span style={{ color: '#111827' }}>Document</span>
        </div>

        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold" style={{ color: '#111827' }}>{doc.file_name}</h1>
            <p className="text-sm mt-1" style={{ color: '#6b7280' }}>
              {doc.word_count.toLocaleString()} words · Uploaded {new Date(doc.created_at).toLocaleDateString()}
            </p>
          </div>
          {activeSummary?.summary_text && (
            <button
              onClick={handleDownload}
              className="px-4 py-2.5 rounded-xl text-sm font-medium border-none cursor-pointer transition-colors flex items-center gap-2"
              style={{ backgroundColor: '#4f46e5', color: '#ffffff' }}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
              </svg>
              Download Summary
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Summary Section */}
            <div className="bg-white rounded-2xl p-6" style={{ border: '1px solid #f3f4f6' }}>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold" style={{ color: '#111827' }}>Summary</h3>
                <button
                  onClick={handleGenerateSummary}
                  disabled={isGenerating}
                  className="px-3 py-1.5 rounded-lg text-xs font-medium border-none cursor-pointer transition-colors"
                  style={{ backgroundColor: '#e0e7ff', color: '#4f46e5' }}
                >
                  {isGenerating ? 'Generating...' : 'Generate Extractive Summary'}
                </button>
              </div>

              {/* Summary Selector */}
              {summaries.length > 1 && (
                <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
                  {summaries.map((s, idx) => (
                    <button
                      key={s.id}
                      onClick={() => setActiveSummary(s)}
                      className="px-3 py-1.5 rounded-lg text-xs font-medium border-none cursor-pointer transition-colors whitespace-nowrap"
                      style={{
                        backgroundColor: activeSummary?.id === s.id ? '#4f46e5' : '#f3f4f6',
                        color: activeSummary?.id === s.id ? '#ffffff' : '#6b7280',
                      }}
                    >
                      {s.summary_type === 'extractive' ? 'Extractive' : 'Abstractive'} #{summaries.length - idx}
                    </button>
                  ))}
                </div>
              )}

              {isGenerating && (
                <div className="text-center py-12">
                  <div className="w-8 h-8 border-2 border-t-transparent border-indigo-500 rounded-full animate-spin mx-auto" />
                  <p className="text-sm mt-2" style={{ color: '#6b7280' }}>Generating extractive summary...</p>
                </div>
              )}

              {genError && (
                <p className="text-sm py-8 text-center" style={{ color: '#dc2626' }}>{genError}</p>
              )}

              {!isGenerating && !genError && activeSummary && (
                <div className="prose prose-sm max-w-none">
                  <div className="flex items-center gap-2 mb-3">
                    <span 
                      className="px-2 py-0.5 rounded text-xs font-medium"
                      style={{ 
                        backgroundColor: activeSummary.summary_type === 'abstractive' ? '#dbeafe' : '#dcfce7',
                        color: activeSummary.summary_type === 'abstractive' ? '#1e40af' : '#166534'
                      }}
                    >
                      {activeSummary.summary_type === 'abstractive' ? 'Abstractive' : 'Extractive'}
                    </span>
                    <span className="text-xs" style={{ color: '#6b7280' }}>
                      {activeSummary.summary_word_count.toLocaleString()} words · 
                      {(activeSummary.compression_ratio * 100).toFixed(1)}% of original
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed whitespace-pre-wrap" style={{ color: '#374151' }}>
                    {activeSummary.summary_text}
                  </p>
                </div>
              )}

              {!isGenerating && !genError && !activeSummary && (
                <div className="text-center py-12">
                  <p className="text-sm" style={{ color: '#6b7280' }}>
                    No summary generated yet. Click the button above to generate an extractive summary.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar Info */}
          <div className="space-y-4">
            <div className="bg-white rounded-2xl p-5" style={{ border: '1px solid #f3f4f6' }}>
              <h3 className="text-sm font-semibold mb-3" style={{ color: '#111827' }}>Document Info</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span style={{ color: '#6b7280' }}>File Name</span>
                  <span className="text-right" style={{ color: '#111827' }}>{doc.file_name}</span>
                </div>
                <div className="flex justify-between">
                  <span style={{ color: '#6b7280' }}>Type</span>
                  <span style={{ color: '#111827' }}>{doc.file_type.toUpperCase()}</span>
                </div>
                <div className="flex justify-between">
                  <span style={{ color: '#6b7280' }}>Word Count</span>
                  <span style={{ color: '#111827' }}>{doc.word_count.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span style={{ color: '#6b7280' }}>Status</span>
                  <span style={{ color: doc.is_processed ? '#059669' : '#d97706' }}>
                    {doc.is_processed ? 'Processed' : 'Processing'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span style={{ color: '#6b7280' }}>Summaries</span>
                  <span style={{ color: '#111827' }}>{summaries.length}</span>
                </div>
              </div>
            </div>

            <Link
              to="/student/dashboard"
              className="block w-full text-center py-2.5 rounded-xl text-sm font-medium no-underline transition-colors"
              style={{ backgroundColor: '#f3f4f6', color: '#374151' }}
            >
              Back to Dashboard
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}