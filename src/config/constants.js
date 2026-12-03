export const APP_NAME = 'SaludCitas'

export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/registro',
  CENTERS: '/centros',
  MY_APPOINTMENTS: '/citas',
  NEW_APPOINTMENT: '/citas/nueva',
  CALENDAR: '/calendario',
  PROFILE: '/perfil',
  ADMIN_CENTERS: '/admin/centros',
  ADMIN_APPOINTMENTS: '/admin/citas',
}

export const SCHEDULE_CONFIG = {
  OPENING_HOUR: 9,
  CLOSING_HOUR: 20,
  // La API solo acepta citas en horas en punto (DD/MM/YYYY HH:00:00)
  SLOT_MINUTES: 60,
  // Lunes (1) a sábado (6); domingo (0) cerrado por defecto
  WORKING_DAYS: [1, 2, 3, 4, 5, 6],
}

export const STORAGE_KEYS = {
  ACCESS_TOKEN: 'saludcitas_access_token',
}
