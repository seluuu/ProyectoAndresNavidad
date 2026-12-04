import { API_ENDPOINTS } from '@/config/constants'
import httpClient from '@/services/httpClient'

export async function getProfile({ signal } = {}) {
  const { data } = await httpClient.get(API_ENDPOINTS.PROFILE, { signal })
  return {
    username: data?.username ?? '',
    name: data?.name ?? '',
    lastname: data?.lastname ?? '',
    email: data?.email ?? '',
    phone: data?.phone ?? '',
    date: data?.date ?? '',
  }
}
