import type { ReactNode } from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '@/shared/hooks/useAuth'
import { LoadingSpinner } from './LoadingSpinner'

type ProtectedRouteProps = {
  children: ReactNode
}

export const ProtectedRoute = ({ children }: ProtectedRouteProps) => {
  const { user, isLoading } = useAuth()

  console.log('ProtectedRoute render:', { isLoading, hasUser: !!user, userName: user?.full_name })

  if (isLoading) {
    console.log('ProtectedRoute: showing loading spinner')
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner />
      </div>
    )
  }

  if (!user) {
    console.log('ProtectedRoute: no user, redirecting to /login')
  } else {
    console.log('ProtectedRoute: user authenticated, rendering children')
  }

  return (
    <>
      {user ? children : <Navigate to={'/login'} />}
    </>
  )

}
