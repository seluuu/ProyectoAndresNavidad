import { API_ENDPOINTS } from '@/config/constants'
import httpClient from '@/services/httpClient'

export async function login({ username, password }) {
  const { data } = await httpClient.post(API_ENDPOINTS.LOGIN, {
    username: username.trim(),
    password,
  })
  return {
    accessToken: data?.access_token ?? '',
  }
}

export async function register({
  username,
  password,
  name = '',
  lastname = '',
  email = '',
  phone = '',
  date = '',
}) {
  const { data } = await httpClient.post(API_ENDPOINTS.REGISTER, {
    username: username.trim(),
    password,
    name: name.trim(),
    lastname: lastname.trim(),
    email: email.trim(),
    phone: phone.trim(),
    date: date.trim(),
  })
  return {
    message: data?.msg ?? 'Usuario creado correctamente',
  }
}
