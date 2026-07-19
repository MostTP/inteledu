import { Link } from 'react-router-dom';
import Navbar from '../Components/Navbar';


export default function EduMindLanding() {
  return (
    <div className="min-h-screen bg-white" style={{ fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" }}>
      <Navbar />

      {/* Hero */}
      <section className="relative pt-10 pb-20 px-6 text-center" style={{ background: 'linear-gradient(180deg, #f5f7ff 0%, #ffffff 100%)' }}>
        <div className="max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium mb-6" style={{ backgroundColor: '#eef2ff', color: '#4f46e5', border: '1px solid #c7d2fe' }}>
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            <span>AI-Powered Education Platform</span>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-5" style={{ color: '#111827', letterSpacing: '-0.025em' }}>
            Summarize anything. 
Generate quizzes <span style={{ color: '#10b981' }}>in 
seconds</span>
          </h1>

          <p className="text-sm max-w-md mx-auto mb-8 leading-relaxed" style={{ color: '#6b7280' }}>
            Paste any content and let BART compress it into concise summaries. Turn
 any topic into T5-generated quizzes with MCQs, True/False, and short-
answer questions — all in one clean workspace.≈
          </p>

          <div className="flex items-center justify-center gap-3 mb-2">
            <Link
              to="/signup"
              className="flex items-center gap-2 text-white text-sm font-medium px-5 py-2.5 rounded-lg border-none cursor-pointer no-underline transition-opacity hover:opacity-90"
              style={{ backgroundColor: '#4f46e5' }}
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              Get Started Free
            </Link>
            <Link
              to="/signin"
              className="flex items-center gap-2 text-sm font-medium px-5 py-2.5 rounded-lg border cursor-pointer no-underline bg-white hover:bg-gray-50 transition-colors"
              style={{ color: '#374151', borderColor: '#e5e7eb' }}
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
              </svg>
              Sign In to Dashboard
            </Link>
          </div>
          <p className="text-xs" style={{ color: '#9ca3af' }}>No credit card required. Free demo accounts available.</p>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 px-6" style={{ backgroundColor: '#f8fafc' }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: '#09090b', letterSpacing: '-0.025em' }}>Two powerful AI tools, one platform</h2>
            <p className="text-sm" style={{ color: '#707070' }}>EduMind is built around two core AI capabilities that save you hours every week.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {[
              { title: 'AI Content Summarizer', desc: 'Powered by BART + TF-IDF. Paste any text — lecture notes, articles, chapters, research papers — and get structured, concise summaries with key concept extraction. Bogus content detection ensures only quality output.' },
              { title: 'AI Quiz Generator', desc: 'Powered by the T5 Transformer. Enter any topic and get MCQs, True/False, and short-answer questions with adjustable difficulty. Beam search ensures diverse, high-quality questions every time.' },
            ].map((feature) => (
              <div key={feature.title} className="min-h-58 rounded-2xl p-6" style={{ backgroundColor: '#ffffff', border: '1px solid #edf0f4', boxShadow: '0 1px 2px rgba(15, 23, 42, 0.12)' }}>
                <div className="w-9 h-9 rounded-lg flex items-center justify-center mb-4" style={{ backgroundColor: '#eef2ff' }}>
                  <svg className="w-5 h-5" fill="none" stroke="#1463ff" viewBox="0 0 24 24" strokeWidth="1.8">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3zm6 11l.9 2.1L21 17l-2.1.9L18 20l-.9-2.1L15 17l2.1-.9L18 14z" />
                  </svg>
                </div>
                <h3 className="font-semibold text-base mb-2" style={{ color: '#111111' }}>{feature.title}</h3>
                <p className="text-xs leading-relaxed" style={{ color: '#858585' }}>{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-16 px-6" style={{ backgroundColor: '#ffffff' }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-bold mb-2" style={{ color: '#111827' }}>How it works</h2>
            <p className="text-sm" style={{ color: '#6b7280' }}>From upload to ready-to-study in three simple steps.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-10">
            {[
              { num: '01', icon: 'M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12', title: 'Paste or Enter', desc: 'Drop in any text content or enter a quiz topic. No uploads needed — just copy, paste, and go.' },
              { num: '02', icon: 'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253', title: 'AI Processes', desc: 'BART + TF-IDF compresses and extracts concepts. T5 generates diverse, high-confidence questions with beam search.' },
              { num: '03', icon: 'M5 13l4 4L19 7', title: 'Review & Use', desc: 'Review summaries with TF-IDF scores. Edit, regenerate, or export quizzes in your preferred format.' },
            ].map((s, i) => (
              <div key={i} className="relative min-h-54 rounded-2xl p-5" style={{ backgroundColor: '#f8fafc', border: '1px solid #eef2f7', boxShadow: '0 1px 2px rgba(15, 23, 42, 0.06)' }}>
                <span className="absolute top-6 right-10 text-4xl font-bold select-none" style={{ color: '#eef2ff' }}>{s.num}</span>
                <div className="relative" style={{ zIndex: 1 }}>
                  <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-5" style={{ backgroundColor: '#3853d9' }}>
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d={s.icon} />
                    </svg>
                  </div>
                  <h3 className="font-semibold text-base mb-3" style={{ color: '#111111' }}>{s.title}</h3>
                  <p className="text-xs leading-relaxed max-w-xs" style={{ color: '#7a7a7a' }}>{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-18 px-6" style={{ backgroundColor: '#f8fafc', borderTop: '1px solid #e2e8f0' }}>
        <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-bold mb-3" style={{ color: '#111111' }}>What users are saying</h2>
          <p className="text-sm" style={{ color: '#737373' }}>EduMind helps people learn faster and create better content.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {[
            { quote: 'EduMind cut my quiz-prep time by 70%. The AI questions are surprisingly well-structured, and the edit step keeps me in control.', name: 'Dr. Sarah Isiaka', role: 'Post-Graduate Student' },
            { quote: 'The summary feed is a game-changer. I used to spend hours skimming lecture notes — now I review key concepts in minutes.', name: 'Sarah Isiaka', role: 'Researcher' },
            { quote: 'I upload problem sets and get fill-in-the-blank exercises instantly. My students love the mock exam feature too.', name: 'Olajide Grace', role: 'Computer Science Student' },
          ].map((t, i) => (
            <div key={i} className="min-h-54 rounded-2xl p-5 flex flex-col" style={{ backgroundColor: '#ffffff', border: '1px solid #eef2f7', boxShadow: '0 1px 2px rgba(15, 23, 42, 0.08)' }}>
              <div className="flex gap-0.5 mb-4">
                {[...Array(5)].map((_, j) => (
                  <svg key={j} className="w-3.5 h-3.5" fill="#fbbf24" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-xs leading-relaxed mb-5" style={{ color: '#3f3f46' }}>&ldquo;{t.quote}&rdquo;</p>
              <div className="flex items-center gap-2.5 mt-auto">
                <div className="w-8 h-8 rounded-full overflow-hidden" style={{ backgroundColor: '#e5e7eb' }}>
                  <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i}`} alt="" className="w-full h-full object-cover" />
                </div>
                <div>
                  <p className="text-xs font-semibold" style={{ color: '#111827' }}>{t.name}</p>
                  <p className="text-xs" style={{ color: '#9ca3af' }}>{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-17 px-6 text-center text-white" style={{ backgroundColor: '#3853d9' }}>
        <div className="max-w-xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold mb-3">Ready to summarize and quiz smarter?</h2>
          <p className="text-sm mb-5" style={{ color: '#ffffff' }}>Join EduMind today and start using BART + T5 to transform how you learn and create content.</p>
          <div className="flex items-center justify-center gap-3">
            <Link
              to="/signup"
              className="text-sm font-medium px-5 py-2.5 rounded-lg border-none cursor-pointer no-underline transition-opacity hover:opacity-90"
              style={{ backgroundColor: '#ffffff', color: '#3853d9' }}
            >
              Create Free Account
            </Link>
            <Link
              to="/signin"
              className="text-sm font-medium px-5 py-2.5 rounded-lg border cursor-pointer no-underline transition-opacity hover:opacity-90"
              style={{ backgroundColor: 'transparent', color: '#ffffff', borderColor: '#ffffff' }}
            >
              Sign In
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6" style={{ backgroundColor: '#101a32' }}>
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-10 mb-10">
            <div>
              <div className="flex items-center gap-2.5 mb-3">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#4f46e5' }}>
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
                <span className="font-bold text-base text-white">EduMind</span>
              </div>
              <p className="text-xs leading-relaxed" style={{ color: '#9ca3af' }}>AI-powered education platform for lecturers and students. Create smarter, study better.</p>
            </div>

            <div>
              <h4 className="text-white font-semibold text-base mb-3">For Students</h4>
              <ul className="space-y-2">
                <li><span className="text-xs cursor-pointer hover:text-white transition-colors" style={{ color: '#9ca3af' }}>Smart Summary Feed</span></li>
                <li><span className="text-xs cursor-pointer hover:text-white transition-colors" style={{ color: '#9ca3af' }}>Mock Exam Simulator</span></li>
                <li><span className="text-xs cursor-pointer hover:text-white transition-colors" style={{ color: '#9ca3af' }}>Study Tracks</span></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold text-base mb-3">Company</h4>
              <ul className="space-y-2">
                <li><span className="text-xs cursor-pointer hover:text-white transition-colors" style={{ color: '#9ca3af' }}>About</span></li>
                <li><span className="text-xs cursor-pointer hover:text-white transition-colors" style={{ color: '#9ca3af' }}>Privacy</span></li>
                <li><span className="text-xs cursor-pointer hover:text-white transition-colors" style={{ color: '#9ca3af' }}>Terms</span></li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-4" style={{ borderTop: '1px solid #1f2937' }}>
            <p className="text-xs" style={{ color: '#6b7280' }}>EduMind Inc. All rights reserved.</p>
            <div className="flex items-center gap-4">
              <span className="cursor-pointer hover:text-white transition-colors" style={{ color: '#9ca3af' }}>
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              </span>
              <span className="cursor-pointer hover:text-white transition-colors" style={{ color: '#9ca3af' }}>
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm4.995 16.979c-.108.27-.39.44-.676.44H14.99c-.287 0-.55-.17-.676-.44l-2.314-5.78-2.314 5.78c-.126.27-.39.44-.676.44H7.68c-.286 0-.568-.17-.676-.44L4.69 7.021c-.108-.27.054-.567.324-.675.27-.108.567.054.675.324l2.314 5.78 2.314-5.78c.126-.27.39-.44.676-.44h1.314c.287 0 .55.17.676.44l2.314 5.78 2.314-5.78c.108-.27.405-.432.675-.324.27.108.432.405.324.675l-2.314 9.958z"/></svg>
              </span>
              <span className="cursor-pointer hover:text-white transition-colors" style={{ color: '#9ca3af' }}>
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
              </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
