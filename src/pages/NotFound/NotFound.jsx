import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui'
import { ROUTES } from '@/config/constants'
import useAuth from '@/hooks/useAuth'
import styles from './NotFound.module.css'

export default function NotFound() {
  const navigate = useNavigate()
  const { isAuthenticated } = useAuth()

  return (
    <section className={styles.container}>
      <span className={styles.code} aria-hidden="true">
        404
      </span>
      <h1>Página no encontrada</h1>
      <p className={styles.description}>
        La ruta que intentas visitar no existe o ha cambiado de ubicación.
      </p>
      <Button onClick={() => navigate(isAuthenticated ? ROUTES.CENTERS : ROUTES.HOME)}>
        {isAuthenticated ? 'Volver a centros' : 'Volver al inicio'}
      </Button>
    </section>
  )
}
