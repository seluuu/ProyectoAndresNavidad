import { API_ENDPOINTS } from '@/config/constants'
import httpClient from '@/services/httpClient'

function normalizeAppointment(appointment) {
  return {
    center: appointment?.center ?? '',
    date: appointment?.date ?? '',
    username: appointment?.username ?? '',
    createdAt: appointment?.created_at ?? '',
  }
}

export async function create({ center, date }) {
  const { data } = await httpClient.post(API_ENDPOINTS.DATE_CREATE, {
    center: center.trim(),
    date: date.trim(),
  })
  return {
    message: data?.msg ?? 'Cita creada correctamente',
  }
}

export async function remove({ center, date }) {
  const { data } = await httpClient.post(API_ENDPOINTS.DATE_DELETE, {
    center: center.trim(),
    date: date.trim(),
  })
  return {
    message: data?.msg ?? 'Cita cancelada correctamente',
  }
}

export async function getByDay(day, { signal } = {}) {
  const { data } = await httpClient.post(
    API_ENDPOINTS.DATE_GET_BY_DAY,
    { day: day.trim() },
    { signal },
  )
  return Array.isArray(data) ? data.map(normalizeAppointment) : []
}

export async function getMine({ signal } = {}) {
  const { data } = await httpClient.get(API_ENDPOINTS.DATE_GET_BY_USER, { signal })
  return Array.isArray(data) ? data.map(normalizeAppointment) : []
}

export async function getAll({ signal } = {}) {
  const { data } = await httpClient.get(API_ENDPOINTS.DATES, { signal })
  return Array.isArray(data) ? data.map(normalizeAppointment) : []
}
