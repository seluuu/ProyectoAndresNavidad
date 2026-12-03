import { Link, NavLink, Outlet } from 'react-router-dom'
import { APP_NAME, ROUTES } from '@/config/constants'
import styles from './PublicLayout.module.css'

const CURRENT_YEAR = new Date().getFullYear()

export default function PublicLayout({ children }) {
  return (
    <div className={styles.wrapper}>
      <a href="#main-content" className={styles.skipLink}>
        Saltar al contenido principal
      </a>

      <header className={styles.header}>
        <div className={styles.headerInner}>
          <Link to={ROUTES.HOME} className={styles.brand}>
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

          <nav className={styles.nav} aria-label="Navegación principal">
            <NavLink
              to={ROUTES.LOGIN}
              className={({ isActive }) =>
                [styles.navLink, isActive ? styles.navLinkActive : ''].filter(Boolean).join(' ')
              }
            >
              Iniciar sesión
            </NavLink>
            <NavLink to={ROUTES.REGISTER} className={styles.navCta}>
              Registrarse
            </NavLink>
          </nav>
        </div>
      </header>

      <main id="main-content" className={styles.main}>
        {children || <Outlet />}
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <span>
            &copy; {CURRENT_YEAR} {APP_NAME}. Gestión de citas médicas.
          </span>
          <span>Atención sanitaria organizada y accesible</span>
        </div>
      </footer>
    </div>
  )
}
