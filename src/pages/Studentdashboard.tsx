import StudentSidebar from "../Components/StudentSidebar";

const stats = [
  { 
    value: '12', 
    label: 'Materials Uploaded', 
    iconBg: '#eef2ff', 
    iconColor: '#4f46e5',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m6.75 12l-3-3m0 0l-3 3m3-3v6m-1.5-15H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
      </svg>
    )
  },
  { 
    value: '8', 
    label: 'Summaries', 
    iconBg: '#ecfdf5', 
    iconColor: '#10b981',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 12h16.5m-16.5 3.75h16.5M3.75 19.5h16.5M5.625 4.5h12.75a1.875 1.875 0 010 3.75H5.625a1.875 1.875 0 010-3.75z" />
      </svg>
    )
  },
  { 
    value: '340', 
    label: 'Banks', 
    iconBg: '#fff7ed', 
    iconColor: '#f97316',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
      </svg>
    )
  },
  { 
    value: '78%', 
    label: 'Questions', 
    iconBg: '#fef2f2', 
    iconColor: '#ef4444',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9 5.25h.008v.008H12v-.008z" />
      </svg>
    )
  },
];

const recentMaterials = [
  { 
    title: 'Introduction to Machine Learning', 
    meta: '2 hours ago · 24 questions', 
    fileType: 'pdf',
    statuses: ['summarized', 'quiz'] 
  },
  { 
    title: 'Climate_change_research.docx', 
    meta: '8,930 words · Jul 13', 
    fileType: 'docx',
    statuses: ['summarized'] 
  },
  { 
    title: 'Algorithms of python.py', 
    meta: '3,100 words · July 12', 
    fileType: 'code',
    statuses: ['summarized', 'quiz'] 
  },
  { 
    title: 'Algorithms of Java.j', 
    meta: '3,100 words · July 12', 
    fileType: 'code',
    statuses: ['summarized'] 
  },
  { 
    title: 'Deep_learning_chapter5.pdf', 
    meta: '6,800 words · July 9', 
    fileType: 'pdf',
    statuses: ['summarized', 'quiz'] 
  },
  { 
    title: 'Deep_learning_chapter5.pdf', 
    meta: '6,800 words · July 9', 
    fileType: 'pdf',
    statuses: ['summarized', 'quiz'] 
  },
  { 
    title: 'Deep_learning_chapter5.pdf', 
    meta: '6,800 words · July 9', 
    fileType: 'pdf',
    statuses: ['summarized'] 
  },
];

const FileIcon = ({ type } : {type: string}) => {
  if (type === 'docx') {
    return (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
      </svg>
    );
  }
  if (type === 'code') {
    return (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
      </svg>
    );
  }
  // PDF / default
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
    </svg>
  );
};

export default function StudentDashboard() {
  return (
    <div className="min-h-screen flex" style={{ backgroundColor: '#f9fafb', fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif" }}>

      {/* Sidebar */}
      <StudentSidebar />

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-1" style={{ color: '#111827' }}>Welcome back, praise</h1>
          <p className="text-sm" style={{ color: '#9ca3af' }}>Here is what is happening with your content today.</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, i) => (
            <div key={i} className="bg-white rounded-2xl p-5" style={{ border: '1px solid #f3f4f6' }}>
              <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-3" style={{ backgroundColor: stat.iconBg }}>
                <div style={{ color: stat.iconColor }}>
                  {stat.icon}
                </div>
              </div>
              <p className="text-2xl font-bold" style={{ color: '#111827' }}>{stat.value}</p>
              <p className="text-xs mt-0.5" style={{ color: '#9ca3af' }}>{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Recent Materials */}
        <div>
          <h2 className="text-lg font-semibold mb-4" style={{ color: '#111827' }}>Recent Materials</h2>
          <div className="bg-white rounded-2xl" style={{ border: '1px solid #f3f4f6' }}>
            {recentMaterials.map((material, i) => (
              <div 
                key={i} 
                className="flex items-center gap-4 px-5 py-4" 
                style={{ borderBottom: i < recentMaterials.length - 1 ? '1px solid #f9fafb' : 'none' }}
              >
                {/* File Icon */}
                <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0" style={{ color: '#9ca3af' }}>
                  <FileIcon type={material.fileType} />
                </div>

                {/* Title & Meta */}
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate" style={{ color: '#111827' }}>{material.title}</p>
                  <p className="text-xs mt-0.5" style={{ color: '#9ca3af' }}>{material.meta}</p>
                </div>

                {/* Status Badges */}
                <div className="flex items-center gap-2 flex-shrink-0">
                  {material.statuses.includes('summarized') && (
                    <span className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-full" style={{ backgroundColor: '#ecfdf5', color: '#059669' }}>
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                      </svg>
                      Summarized
                    </span>
                  )}
                  {material.statuses.includes('quiz') && (
                    <span className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-full" style={{ backgroundColor: '#fef3c7', color: '#d97706' }}>
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      Quiz
                    </span>
                  )}


                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}