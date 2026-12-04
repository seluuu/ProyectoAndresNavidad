import { useState } from 'react'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import { Link, useNavigate } from 'react-router-dom'
import { Button, ErrorMessage, Input } from '@/components/ui'
import { ROUTES } from '@/config/constants'
import useAuth from '@/hooks/useAuth'
import { mapApiError } from '@/utils/errors'
import {
  validateBirthDate,
  validateEmail,
  validatePhone,
  validateUsername,
} from '@/utils/validators'
import styles from './Register.module.css'

export default function Register() {
  const navigate = useNavigate()
  const { register: registerUser } = useAuth()
  const [serverError, setServerError] = useState('')

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      username: '',
      name: '',
      lastname: '',
      email: '',
      phone: '',
      date: '',
      password: '',
      confirmPassword: '',
    },
  })

  const onSubmit = async (values) => {
    setServerError('')
    try {
      await registerUser({
        username: values.username,
        password: values.password,
        name: values.name,
        lastname: values.lastname,
        email: values.email,
        phone: values.phone,
        date: values.date,
      })
      toast.success('Cuenta creada correctamente. Ya puedes iniciar sesión.')
      navigate(ROUTES.LOGIN, {
        replace: true,
        state: { username: values.username.trim() },
      })
    } catch (error) {
      setServerError(mapApiError(error, 'register'))
    }
  }

  return (
    <section className={styles.container} aria-labelledby="register-title">
      <div className={styles.header}>
        <h1 id="register-title">Crear cuenta</h1>
        <p className={styles.subtitle}>
          Completa tus datos para solicitar y gestionar tus citas médicas.
        </p>
      </div>

      <form className={styles.form} onSubmit={handleSubmit(onSubmit)} noValidate>
        {serverError && (
          <ErrorMessage title="No se pudo completar el registro" message={serverError} />
        )}

        <Input
          label="Nombre de usuario"
          autoComplete="username"
          placeholder="Ej. juanperez"
          required
          error={errors.username?.message}
          {...register('username', {
            validate: validateUsername,
          })}
        />

        <div className={styles.row}>
          <Input
            label="Nombre"
            autoComplete="given-name"
            placeholder="Juan"
            required
            error={errors.name?.message}
            {...register('name', {
              required: 'El nombre es obligatorio.',
            })}
          />
          <Input
            label="Apellidos"
            autoComplete="family-name"
            placeholder="Pérez García"
            required
            error={errors.lastname?.message}
            {...register('lastname', {
              required: 'Los apellidos son obligatorios.',
            })}
          />
        </div>

        <div className={styles.row}>
          <Input
            label="Correo electrónico"
            type="email"
            autoComplete="email"
            placeholder="juan@email.com"
            required
            error={errors.email?.message}
            {...register('email', {
              validate: validateEmail,
            })}
          />
          <Input
            label="Teléfono"
            type="tel"
            autoComplete="tel"
            placeholder="600 000 000"
            required
            error={errors.phone?.message}
            {...register('phone', {
              validate: validatePhone,
            })}
          />
        </div>

        <Input
          label="Fecha de nacimiento"
          placeholder="DD/MM/AAAA"
          helperText="Formato requerido por el servicio: DD/MM/AAAA (ej. 25/12/1990)."
          required
          error={errors.date?.message}
          {...register('date', {
            validate: validateBirthDate,
          })}
        />

        <div className={styles.row}>
          <Input
            label="Contraseña"
            type="password"
            autoComplete="new-password"
            placeholder="Mínimo 6 caracteres"
            required
            error={errors.password?.message}
            {...register('password', {
              required: 'La contraseña es obligatoria.',
              minLength: {
                value: 6,
                message: 'La contraseña debe tener al menos 6 caracteres.',
              },
            })}
          />
          <Input
            label="Repetir contraseña"
            type="password"
            autoComplete="new-password"
            placeholder="Repite tu contraseña"
            required
            error={errors.confirmPassword?.message}
            {...register('confirmPassword', {
              required: 'Confirma tu contraseña.',
              validate: (value, formValues) =>
                value === formValues.password || 'Las contraseñas no coinciden.',
            })}
          />
        </div>

        <Button type="submit" fullWidth loading={isSubmitting}>
          Crear cuenta
        </Button>
      </form>

      <p className={styles.footer}>
        ¿Ya tienes una cuenta?{' '}
        <Link to={ROUTES.LOGIN} className={styles.link}>
          Inicia sesión
        </Link>
      </p>
    </section>
  )
}
