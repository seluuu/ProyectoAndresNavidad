import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui'
import { APP_NAME, ROUTES } from '@/config/constants'
import PublicLayout from '@/layouts/PublicLayout'
import styles from './App.module.css'

export default function App() {
  const navigate = useNavigate()

  return (
    <PublicLayout>
      <section className={styles.hero}>
        <span className={styles.badge}>Gestión sanitaria online</span>
        <h1>Bienvenido a {APP_NAME}</h1>
        <p className={styles.subtitle}>
          Consulta nuestros centros médicos, revisa la disponibilidad en tiempo real y
          gestiona tus citas de forma rápida y segura.
        </p>
        <div className={styles.actions}>
          <Button onClick={() => navigate(ROUTES.LOGIN)}>Iniciar sesión</Button>
          <Button variant="outline" onClick={() => navigate(ROUTES.REGISTER)}>
            Crear cuenta
          </Button>
        </div>
      </section>
    </PublicLayout>
  )
}
