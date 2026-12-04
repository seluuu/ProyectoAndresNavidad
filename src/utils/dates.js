import { format, isBefore, isValid, parse, startOfDay } from 'date-fns'
import { es } from 'date-fns/locale'

export const API_DATETIME_FORMAT = 'dd/MM/yyyy HH:mm:ss'
export const API_DAY_FORMAT = 'dd/MM/yyyy'

export function parseApiDateTime(value) {
  if (!value || typeof value !== 'string') return null
  const trimmed = value.trim()
  const parsed = parse(trimmed, API_DATETIME_FORMAT, new Date())
  if (!isValid(parsed)) return null
  if (format(parsed, API_DATETIME_FORMAT) !== trimmed) return null
  return parsed
}

export function parseApiDay(value) {
  if (!value || typeof value !== 'string') return null
  const trimmed = value.trim()
  const parsed = parse(trimmed, API_DAY_FORMAT, new Date())
  if (!isValid(parsed)) return null
  if (format(parsed, API_DAY_FORMAT) !== trimmed) return null
  return parsed
}

export function formatApiDateTime(date) {
  if (!(date instanceof Date) || !isValid(date)) return ''
  const normalized = new Date(date.getTime())
  normalized.setMinutes(0, 0, 0)
  return format(normalized, API_DATETIME_FORMAT)
}

export function formatApiDay(date) {
  if (!(date instanceof Date) || !isValid(date)) return ''
  return format(date, API_DAY_FORMAT)
}

export function formatForDisplay(value) {
  const date = value instanceof Date ? value : parseApiDateTime(value)
  if (!date || !isValid(date)) return ''
  return format(date, "eee, d MMM yyyy '·' HH:mm", { locale: es })
}

export function formatDayForDisplay(value) {
  const date = value instanceof Date ? value : parseApiDay(value)
  if (!date || !isValid(date)) return ''
  return format(date, "d 'de' MMMM 'de' yyyy", { locale: es })
}

export function isPastSlot(value, referenceDate = new Date()) {
  const date = value instanceof Date ? value : parseApiDateTime(value)
  if (!date || !isValid(date)) return true
  return isBefore(date, referenceDate)
}

export function isValidBirthDate(dayStr, referenceDate = new Date()) {
  const parsed = parseApiDay(dayStr)
  if (!parsed) return false
  if (parsed.getFullYear() < 1900) return false
  const today = startOfDay(referenceDate)
  return !isBefore(today, startOfDay(parsed))
}
