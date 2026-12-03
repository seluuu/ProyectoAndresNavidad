import { useEffect, useId, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { Button } from '@/components/ui'
import { APP_NAME, ROUTES } from '@/config/constants'
import styles from './AppLayout.module.css'

const USER_LINKS = [
  { to: ROUTES.CENTERS, label: 'Centros' },
  { to: ROUTES.MY_APPOINTMENTS, label: 'Mis citas' },
  { to: ROUTES.NEW_APPOINTMENT, label: 'Pedir cita' },
  { to: ROUTES.CALENDAR, label: 'Calendario' },
  { to: ROUTES.PROFILE, label: 'Perfil' },
]

const ADMIN_LINKS = [
  { to: ROUTES.ADMIN_CENTERS, label: 'Admin centros' },
  { to: ROUTES.ADMIN_APPOINTMENTS, label: 'Admin citas' },
]

const CURRENT_YEAR = new Date().getFullYear()

export default function AppLayout({
  children,
  isAdmin = false,
  userName = '',
  onLogout,
}) {
  const [openMenuPath, setOpenMenuPath] = useState(null)
  const mobileMenuId = useId()
  const location = useLocation()
  const menuOpen = openMenuPath === location.pathname

  useEffect(() => {
    if (!menuOpen) return undefined
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpenMenuPath(null)
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [menuOpen])

  const getNavLinkClass = ({ isActive }) =>
    [styles.navLink, isActive ? styles.navLinkActive : ''].filter(Boolean).join(' ')

  return (
    <div className={styles.wrapper}>
      <a href="#main-content" className={styles.skipLink}>
        Saltar al contenido principal
      </a>

      <header className={styles.header}>
        <div className={styles.headerInner}>
          <Link to={ROUTES.CENTERS} className={styles.brand}>
            <svg
              className={styles.brandIcon}
              viewBox="0 0 64 64"
              fill="none"
              aria-hidden="true"
            >
              <rect width="64" height="64" rx="16" fill="currentColor" />
              <rect x="26" y="14" width="12" height="36" rx="3" fill="#ffffff" />
              <rect x="14" y="26" width="36" height="12" rx="3" fill="#ffffff" />
            </svg>
            <span>{APP_NAME}</span>
          </Link>

          <nav className={styles.desktopNav} aria-label="Navegación de la aplicación">
            {USER_LINKS.map((item) => (
              <NavLink key={item.to} to={item.to} end className={getNavLinkClass}>
                {item.label}
              </NavLink>
            ))}

            {isAdmin && (
              <>
                <span className={styles.adminDivider} aria-hidden="true" />
                {ADMIN_LINKS.map((item) => (
                  <NavLink key={item.to} to={item.to} className={getNavLinkClass}>
                    {item.label}
                  </NavLink>
                ))}
              </>
            )}
          </nav>

          <div className={styles.desktopActions}>
            {isAdmin && <span className={styles.adminBadge}>Admin</span>}
            {userName && <span className={styles.userName}>{userName}</span>}
            {onLogout && (
              <Button variant="outline" size="sm" onClick={onLogout}>
                Cerrar sesión
              </Button>
            )}
          </div>

          <button
            type="button"
            className={styles.menuToggle}
            aria-expanded={menuOpen}
            aria-controls={mobileMenuId}
            aria-label={menuOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
            onClick={() =>
              setOpenMenuPath((prev) => (prev === location.pathname ? null : location.pathname))
            }
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              {menuOpen ? (
                <>
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </>
              ) : (
                <>
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </>
              )}
            </svg>
          </button>
        </div>

        {menuOpen && (
          <nav
            id={mobileMenuId}
            className={styles.mobileMenu}
            aria-label="Menú móvil de navegación"
          >
            <div className={styles.mobileNavList}>
              {USER_LINKS.map((item) => (
                <NavLink key={item.to} to={item.to} end className={getNavLinkClass}>
                  {item.label}
                </NavLink>
              ))}

              {isAdmin && (
                <>
                  <span className={styles.mobileSectionLabel}>Administración</span>
                  {ADMIN_LINKS.map((item) => (
                    <NavLink key={item.to} to={item.to} className={getNavLinkClass}>
                      {item.label}
                    </NavLink>
                  ))}
                </>
              )}
            </div>

            {(userName || onLogout) && (
              <div className={styles.mobileFooter}>
                <div>
                  {userName && <span className={styles.userName}>{userName}</span>}
                </div>
                {onLogout && (
                  <Button variant="outline" size="sm" onClick={onLogout}>
                    Cerrar sesión
                  </Button>
                )}
              </div>
            )}
          </nav>
        )}
      </header>

      <main id="main-content" className={styles.main}>
        {children || <Outlet />}
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <span>
            &copy; {CURRENT_YEAR} {APP_NAME}
          </span>
          <span>Portal de pacientes y centros médicos</span>
        </div>
      </footer>
    </div>
  )
}
