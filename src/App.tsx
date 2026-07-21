import { Route, Routes } from 'react-router-dom';
import EduMindLanding from './pages/EduLanding';
import SignIn from './pages/SignIn';
import SignUp from './pages/Signup';
import QuizGeneratorPage from './pages/Generator';
import QuestionBankPage from './pages/QuestionBank';
import StudentDashboardPage from './pages/Studentdashboard';
import QuestionDetailPage from './pages/DetailetPracticePage';
import DocumentDetailPage from './pages/DocumentDetailPage'; // NEW
import SettingsPage from './pages/SettinbgsPage';
import ProtectedRoute from './Components/ProtectrectRoute';

function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<EduMindLanding />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />
        
        {/* Protected Student Routes */}
        <Route path="/student/dashboard" element={
          <ProtectedRoute><StudentDashboardPage /></ProtectedRoute>
        } />
        <Route path="/student/quiz-generator" element={
          <ProtectedRoute><QuizGeneratorPage /></ProtectedRoute>
        } />
        <Route path="/student/question-bank" element={
          <ProtectedRoute><QuestionBankPage /></ProtectedRoute>
        } />
        <Route path="/student/question/:id" element={
          <ProtectedRoute><QuestionDetailPage /></ProtectedRoute>
        } />
        <Route path="/student/document/:id" element={ // NEW
          <ProtectedRoute><DocumentDetailPage /></ProtectedRoute>
        } />
        <Route path="/student/settings" element={
          <ProtectedRoute><SettingsPage /></ProtectedRoute>
        } />
      </Routes>
    </div>
  );
}

export default App;