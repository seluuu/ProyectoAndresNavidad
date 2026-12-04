import { jwtDecode } from 'jwt-decode'
import { STORAGE_KEYS } from '@/config/constants'

export function getToken() {
  try {
    return window.localStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN)
  } catch {
    return null
  }
}

export function setToken(token) {
  try {
    if (token) {
      window.localStorage.setItem(STORAGE_KEYS.ACCESS_TOKEN, token)
    } else {
      window.localStorage.removeItem(STORAGE_KEYS.ACCESS_TOKEN)
    }
  } catch {
    // Ignorar errores de almacenamiento (modo privado/cuota)
  }
}

export function removeToken() {
  try {
    window.localStorage.removeItem(STORAGE_KEYS.ACCESS_TOKEN)
  } catch {
    // Ignorar errores de almacenamiento
  }
}

export function decodeToken(token) {
  if (!token || typeof token !== 'string') return null
  try {
    return jwtDecode(token)
  } catch {
    return null
  }
}

export function isTokenExpired(token, nowMs = Date.now()) {
  const payload = decodeToken(token)
  if (!payload || typeof payload.exp !== 'number') return true
  return payload.exp * 1000 <= nowMs
}

export function getTokenExpirationMs(token) {
  const payload = decodeToken(token)
  if (!payload || typeof payload.exp !== 'number') return null
  return payload.exp * 1000
}

export function getTokenUsername(token) {
  const payload = decodeToken(token)
  if (!payload || typeof payload.sub !== 'string') return null
  return payload.sub
}
