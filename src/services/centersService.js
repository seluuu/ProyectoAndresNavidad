import { API_ENDPOINTS } from '@/config/constants'
import httpClient from '@/services/httpClient'

function normalizeCenter(center) {
  return {
    name: center?.name ?? '',
    address: center?.address ?? '',
    phone: center?.phone ?? '',
  }
}

export async function getCenters({ signal } = {}) {
  const { data } = await httpClient.get(API_ENDPOINTS.CENTERS, { signal })
  return Array.isArray(data) ? data.map(normalizeCenter) : []
}

export async function createCenter({ name, address, phone = '' }) {
  const payload = {
    name: name.trim(),
    address: address.trim(),
  }
  const cleanPhone = phone.trim()
  if (cleanPhone) {
    payload.phone = cleanPhone
  }

  const { data } = await httpClient.post(API_ENDPOINTS.CENTERS, payload)
  return {
    message: data?.msg ?? 'Centro creado correctamente',
  }
}
