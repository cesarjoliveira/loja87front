import { Navigate } from 'react-router-dom'
import type { ReactNode } from 'react'
import { useAuth } from '../hooks/useAuth'

interface Props {
  children: ReactNode
}

export default function ProtectedRoute({ children }: Props) {
  const { isAuthenticated, loading } = useAuth()

  // enquanto verifica sessão
  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center">
        <span className="text-gray-600">Carregando...</span>
      </div>
    )
  }

  // não logado → volta pro login
  if (!isAuthenticated) {
    return <Navigate to="/" replace />
  }

  // logado → libera
  return <>{children}</>
}