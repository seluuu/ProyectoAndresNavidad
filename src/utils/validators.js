import { isValidBirthDate } from '@/utils/dates'

export const USERNAME_REGEX = /^[a-zA-Z0-9._-]{3,30}$/
export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
export const PHONE_REGEX = /^\+?[\d\s-]{9,15}$/

export function validateUsername(value) {
  if (!value || !value.trim()) return 'El nombre de usuario es obligatorio.'
  if (!USERNAME_REGEX.test(value.trim())) {
    return 'Debe tener entre 3 y 30 caracteres (letras, números, ".", "_" o "-").'
  }
  return true
}

export function validateEmail(value) {
  if (!value || !value.trim()) return 'El correo electrónico es obligatorio.'
  if (!EMAIL_REGEX.test(value.trim())) {
    return 'Introduce un correo electrónico válido.'
  }
  return true
}

export function validatePhone(value) {
  if (!value || !value.trim()) return 'El teléfono es obligatorio.'
  const digitsOnly = value.replace(/\D/g, '')
  if (!PHONE_REGEX.test(value.trim()) || digitsOnly.length < 9 || digitsOnly.length > 15) {
    return 'Introduce un número de teléfono válido (al menos 9 dígitos).'
  }
  return true
}

export function validateBirthDate(value) {
  if (!value || !value.trim()) return 'La fecha de nacimiento es obligatoria.'
  if (!isValidBirthDate(value.trim())) {
    return 'Usa una fecha válida en formato DD/MM/AAAA y que no sea futura.'
  }
  return true
}
