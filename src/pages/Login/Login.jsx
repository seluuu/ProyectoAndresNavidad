import { useState } from 'react'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Button, ErrorMessage, Input } from '@/components/ui'
import { ROUTES } from '@/config/constants'
import useAuth from '@/hooks/useAuth'
import { mapApiError } from '@/utils/errors'
import styles from './Login.module.css'

export default function Login() {
  const navigate = useNavigate()
  const location = useLocation()
  const { login } = useAuth()
  const [serverError, setServerError] = useState('')

  const initialUsername = location.state?.username || ''
  const fromLocation = location.state?.from
  const redirectPath = fromLocation
    ? `${fromLocation.pathname}${fromLocation.search || ''}`
    : ROUTES.CENTERS

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      username: initialUsername,
      password: '',
    },
  })

  const onSubmit = async (values) => {
    setServerError('')
    try {
      const profile = await login(values)
      toast.success(`Bienvenido, ${profile.name || profile.username}.`)
      navigate(redirectPath, { replace: true })
    } catch (error) {
      setServerError(mapApiError(error, 'login'))
    }
  }

  return (
    <section className={styles.container} aria-labelledby="login-title">
      <div className={styles.header}>
        <h1 id="login-title">Iniciar sesión</h1>
        <p className={styles.subtitle}>
          Accede con tu usuario para consultar centros y gestionar tus citas médicas.
        </p>
      </div>

      <form className={styles.form} onSubmit={handleSubmit(onSubmit)} noValidate>
        {serverError && (
          <ErrorMessage title="No se pudo iniciar sesión" message={serverError} />
        )}

        <Input
          label="Usuario"
          autoComplete="username"
          placeholder="Ej. juanperez"
          required
          error={errors.username?.message}
          {...register('username', {
            required: 'Introduce tu nombre de usuario.',
          })}
        />

        <Input
          label="Contraseña"
          type="password"
          autoComplete="current-password"
          placeholder="Tu contraseña"
          required
          error={errors.password?.message}
          {...register('password', {
            required: 'Introduce tu contraseña.',
          })}
        />

        <Button type="submit" fullWidth loading={isSubmitting}>
          Entrar
        </Button>
      </form>

      <p className={styles.footer}>
        ¿Aún no tienes cuenta?{' '}
        <Link to={ROUTES.REGISTER} className={styles.link}>
          Regístrate aquí
        </Link>
      </p>
    </section>
  )
}
