import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '#/hooks/useAuth'

const ProtectedRoute = () => {
  const { isAuth } = useAuth()
  const location = useLocation()

  if (!isAuth) return <Navigate to='/login' replace state={{ from: location }} />

  if (location.pathname === '/') return <Navigate to={'/dashboard'} replace />

  return <Outlet />
}

export default ProtectedRoute
