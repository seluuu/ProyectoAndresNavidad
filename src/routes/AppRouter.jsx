import { Route, Routes, useSearchParams } from 'react-router-dom'
import { EmptyState } from '@/components/ui'
import { ROUTES } from '@/config/constants'
import useAuth from '@/hooks/useAuth'
import AppLayout from '@/layouts/AppLayout'
import PublicLayout from '@/layouts/PublicLayout'
import Centers from '@/pages/Centers/Centers'
import Home from '@/pages/Home/Home'
import Login from '@/pages/Login/Login'
import NotFound from '@/pages/NotFound/NotFound'
import Register from '@/pages/Register/Register'
import AdminRoute from '@/routes/AdminRoute'
import ProtectedRoute from '@/routes/ProtectedRoute'
import PublicOnlyRoute from '@/routes/PublicOnlyRoute'

function AuthenticatedLayout() {
  const { user, isAdmin, logout } = useAuth()
  const displayName = user?.name
    ? `${user.name} ${user.lastname || ''}`.trim()
    : user?.username || ''

  return (
    <AppLayout
      isAdmin={isAdmin}
      userName={displayName}
      onLogout={() => logout()}
    />
  )
}

function SectionPlaceholder({ title, description, showSelectedCenter = false }) {
  const [searchParams] = useSearchParams()
  const selectedCenter = showSelectedCenter ? searchParams.get('center') : ''

  return (
    <EmptyState
      title={title}
      description={
        selectedCenter
          ? `${description} Centro preseleccionado: ${selectedCenter}.`
          : description
      }
    />
  )
}

export default function AppRouter() {
  return (
    <Routes>
      {/* Rutas públicas */}
      <Route element={<PublicLayout />}>
        <Route path={ROUTES.HOME} element={<Home />} />

        <Route element={<PublicOnlyRoute />}>
          <Route path={ROUTES.LOGIN} element={<Login />} />
          <Route path={ROUTES.REGISTER} element={<Register />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Route>

      {/* Rutas privadas (requieren sesión iniciada) */}
      <Route element={<ProtectedRoute />}>
        <Route element={<AuthenticatedLayout />}>
          <Route path={ROUTES.CENTERS} element={<Centers />} />
          <Route
            path={ROUTES.MY_APPOINTMENTS}
            element={
              <SectionPlaceholder
                title="Mis citas"
                description="Esta sección se implementará en la Fase 6."
              />
            }
          />
          <Route
            path={ROUTES.NEW_APPOINTMENT}
            element={
              <SectionPlaceholder
                title="Nueva cita"
                description="El formulario de reserva se implementará en la Fase 6."
                showSelectedCenter
              />
            }
          />
          <Route
            path={ROUTES.CALENDAR}
            element={
              <SectionPlaceholder
                title="Calendario de disponibilidad"
                description="El calendario visual se implementará en la Fase 7."
              />
            }
          />
          <Route
            path={ROUTES.PROFILE}
            element={
              <SectionPlaceholder
                title="Mi perfil"
                description="La vista de perfil se implementará en la Fase 8."
              />
            }
          />

          {/* Rutas de administración */}
          <Route element={<AdminRoute />}>
            <Route
              path={ROUTES.ADMIN_CENTERS}
              element={
                <SectionPlaceholder
                  title="Administración de centros"
                  description="El panel de administración de centros se implementará en la Fase 9."
                />
              }
            />
            <Route
              path={ROUTES.ADMIN_APPOINTMENTS}
              element={
                <SectionPlaceholder
                  title="Administración de citas"
                  description="El panel de administración de citas se implementará en la Fase 9."
                />
              }
            />
          </Route>
        </Route>
      </Route>
    </Routes>
  )
}
