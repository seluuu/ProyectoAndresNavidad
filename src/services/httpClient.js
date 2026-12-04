import axios from 'axios'
import { API_ENDPOINTS } from '@/config/constants'
import { ENV } from '@/config/env'
import { getToken, removeToken } from '@/utils/tokenStorage'

const EXEMPT_401_PATHS = [API_ENDPOINTS.LOGIN, API_ENDPOINTS.DATE_DELETE]

let unauthorizedHandler = null

export function setUnauthorizedHandler(handler) {
  unauthorizedHandler = typeof handler === 'function' ? handler : null
}

function getNormalizedPath(url = '') {
  if (!url) return ''
  try {
    const parsed = new URL(url, 'http://localhost')
    return parsed.pathname.replace(/\/+$/, '')
  } catch {
    return url.split('?')[0].replace(/\/+$/, '')
  }
}

function isExempt401Request(config) {
  const path = getNormalizedPath(config?.url)
  return EXEMPT_401_PATHS.some((exemptPath) => path === exemptPath || path.endsWith(exemptPath))
}

const httpClient = axios.create({
  baseURL: ENV.API_BASE_URL,
  timeout: ENV.HTTP_TIMEOUT_MS,
  headers: {
    'Content-Type': 'application/json',
  },
})

httpClient.interceptors.request.use((config) => {
  const token = getToken()
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

httpClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error?.response?.status
    if (status === 401 && !isExempt401Request(error.config)) {
      removeToken()
      unauthorizedHandler?.()
    }
    return Promise.reject(error)
  },
)

export default httpClient
