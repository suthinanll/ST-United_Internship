import { Route, Routes } from 'react-router-dom'
import Navbar from '@/components/Navbar'
import { SignedInOnly, SignedOutOnly } from '@/components/RouteGuards'
import BoardPage from '@/pages/BoardPage'
import HomePage from '@/pages/HomePage'
import LoginPage from '@/pages/LoginPage'
import NotFoundPage from '@/pages/NotFoundPage'
import ProjectsPage from '@/pages/ProjectsPage'
import RegisterPage from '@/pages/RegisterPage'

export default function App() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-4 md:px-6">
      <Navbar />
      <main className="py-8">
        <Routes>
          <Route element={<SignedInOnly />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/projects/:id" element={<BoardPage />} />
          </Route>
          <Route element={<SignedOutOnly />}>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
          </Route>
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </div>
  )
}
