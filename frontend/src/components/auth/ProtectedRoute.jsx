import { Navigate, useLocation } from 'react-router-dom'
import { isAuthenticated } from '@/lib/auth'

function ProtectedRoute({ children }) {
  const location = useLocation()

  if (!isAuthenticated()) {
    return <Navigate to="/auth/sign-in" state={{ from: location }} replace />
  }

  return children
}

export default ProtectedRoute
