import { ReactNode } from 'react'
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import { Layout } from './components/ui/Layout'
import { Login, Signup } from './pages/Login'
import { Dashboard } from './pages/Dashboard'
import { UploadPage } from './pages/Upload'
import { ResumoDiario } from './pages/ResumoDiario'
import { isSupabaseConfigured } from './lib/supabase'

const PrivateRoute = ({ children }: { children?: ReactNode }) => {
  const { session, loading } = useAuth()

  if (loading) {
    return <div className="min-h-screen bg-slate-950 flex items-center justify-center text-slate-500">Carregando...</div>
  }

  // If Supabase is configured, enforce session check.
  // If NOT configured (Demo Mode), allow access without session.
  if (!session && isSupabaseConfigured) {
     return <Navigate to="/login" replace />
  }

  return <Layout>{children}</Layout>
}

const App = () => {
  return (
    <AuthProvider>
      <HashRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          
          <Route
            path="/dashboard"
            element={
              <PrivateRoute>
                <Dashboard />
              </PrivateRoute>
            }
          />
          <Route
            path="/upload"
            element={
              <PrivateRoute>
                <UploadPage />
              </PrivateRoute>
            }
          />
          <Route
            path="/resumo-diario"
            element={
              <PrivateRoute>
                <ResumoDiario />
              </PrivateRoute>
            }
          />
        </Routes>
      </HashRouter>
    </AuthProvider>
  )
}

export default App