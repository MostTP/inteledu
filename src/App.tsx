import { Route, Routes } from 'react-router-dom'
import EduMindLanding from './pages/EduLanding'
import SignIn from './pages/SignIn'
import SignUp from './pages/Signup'
import SummarizerPage from './pages/Summarizer'
import QuizGeneratorPage from './pages/Generator'
import QuestionBankPage from './pages/QuestionBank'
import StudentDashboardPage from './pages/Studentdashboard'
import QuestionDetailPage from './pages/DetailetPracticePage'
import SettingsPage from './pages/SettinbgsPage'

function App() {

  return (
    <div>
      <Routes>
        <Route path="/" element={<EduMindLanding />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path='/student/dashboard' element={<StudentDashboardPage />} />
        <Route path="/student/summarizer" element={<SummarizerPage />} />
        <Route path="/student/quiz-generator" element={<QuizGeneratorPage />} />
        <Route path="/student/question-bank" element={<QuestionBankPage />} />
        <Route path="/student/question/:id" element={<QuestionDetailPage/>} />
        <Route path="/student/settings" element={<SettingsPage />} />
      </Routes>
    </div>
  )
}

export default App
