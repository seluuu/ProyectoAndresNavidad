import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui'
import { APP_NAME, ROUTES } from '@/config/constants'
import useAuth from '@/hooks/useAuth'
import styles from './Home.module.css'

const FEATURES = [
  {
    title: 'Centros disponibles',
    description:
      'Consulta la red de centros médicos activos con su ubicación y teléfono de contacto.',
  },
  {
    title: 'Disponibilidad en tiempo real',
    description:
      'Visualiza los huecos libres por día y centro antes de confirmar tu reserva.',
  },
  {
    title: 'Control de tus citas',
    description:
      'Revisa tus próximas citas médicas y cancélalas fácilmente cuando lo necesites.',
  },
]

export default function Home() {
  const navigate = useNavigate()
  const { isAuthenticated } = useAuth()

  return (
    <>
      <section className={styles.hero}>
        <span className={styles.badge}>Gestión sanitaria online</span>
        <h1>Tu cita médica, sin esperas en {APP_NAME}</h1>
        <p className={styles.subtitle}>
          Accede al portal de pacientes para consultar centros médicos, revisar la
          disponibilidad horaria y gestionar todas tus citas desde un único lugar.
        </p>
        <div className={styles.actions}>
          {isAuthenticated ? (
            <Button size="lg" onClick={() => navigate(ROUTES.CENTERS)}>
              Ir a mis centros
            </Button>
          ) : (
            <>
              <Button size="lg" onClick={() => navigate(ROUTES.LOGIN)}>
                Iniciar sesión
              </Button>
              <Button size="lg" variant="outline" onClick={() => navigate(ROUTES.REGISTER)}>
                Crear cuenta
              </Button>
            </>
          )}
        </div>
      </section>

      <section className={styles.features} aria-label="Funcionalidades principales">
        {FEATURES.map((feature) => (
          <article key={feature.title} className={styles.featureCard}>
            <h2 className={styles.featureTitle}>{feature.title}</h2>
            <p className={styles.featureText}>{feature.description}</p>
          </article>
        ))}
      </section>
    </>
  )
}
