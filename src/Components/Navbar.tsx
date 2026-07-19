import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between px-8 py-5 max-w-6xl mx-auto">
      <Link to="/" className="flex items-center gap-2.5 no-underline">
        <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#4f46e5' }}>
          <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
          </svg>
        </div>
        <span className="font-bold text-base" style={{ color: '#1e1b4b' }}>EduMind</span>
      </Link>

      <div className="hidden md:flex items-center gap-8 text-sm" style={{ color: '#6b7280' }}>
        <a href="#features" className="hover:text-gray-900 transition-colors no-underline" style={{ color: '#6b7280' }}>Features</a>
        <a href="#how-it-works" className="hover:text-gray-900 transition-colors no-underline" style={{ color: '#6b7280' }}>How it works</a>
        <a href="#testimonials" className="hover:text-gray-900 transition-colors no-underline" style={{ color: '#6b7280' }}>Testimonials</a>
      </div>

      <div className="flex items-center gap-3">
        <Link
          to="/signin"
          className="text-sm font-medium bg-transparent border-none cursor-pointer no-underline"
          style={{ color: '#374151' }}
        >
          Log In
        </Link>
        <Link
          to="/signup"
          className="text-sm font-medium text-white px-4 py-2 rounded-lg border-none cursor-pointer no-underline"
          style={{ backgroundColor: '#4f46e5' }}
        >
          Get started
        </Link>
      </div>
    </nav>
  );
}