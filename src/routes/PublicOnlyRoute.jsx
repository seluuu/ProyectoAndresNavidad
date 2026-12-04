import { Navigate, Outlet } from 'react-router-dom'
import { Spinner } from '@/components/ui'
import { ROUTES } from '@/config/constants'
import useAuth from '@/hooks/useAuth'

export default function PublicOnlyRoute() {
  const { isAuthenticated, loading } = useAuth()

  if (loading) {
    return <Spinner centered showLabel label="Cargando..." />
  }

  if (isAuthenticated) {
    return <Navigate to={ROUTES.CENTERS} replace />
  }

  return <Outlet />
}
