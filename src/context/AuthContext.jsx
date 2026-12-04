import { useCallback, useEffect, useMemo, useState } from 'react'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'
import { ROUTES } from '@/config/constants'
import { AuthContext } from '@/context/authContextInstance'
import * as authService from '@/services/authService'
import { setUnauthorizedHandler } from '@/services/httpClient'
import * as profileService from '@/services/profileService'
import { isAdmin as checkIsAdmin } from '@/utils/roles'
import {
  getToken,
  getTokenExpirationMs,
  isTokenExpired,
  removeToken,
  setToken as saveToken,
} from '@/utils/tokenStorage'

function getInitialToken() {
  const stored = getToken()
  if (!stored) return null
  if (isTokenExpired(stored)) {
    removeToken()
    return null
  }
  return stored
}

export default function AuthProvider({ children }) {
  const navigate = useNavigate()
  const [token, setTokenState] = useState(getInitialToken)
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(() => Boolean(getInitialToken()))

  const handleSessionExpired = useCallback(() => {
    removeToken()
    setTokenState(null)
    setUser(null)
    toast.error('Tu sesión ha caducado. Inicia sesión de nuevo.', {
      id: 'session-expired',
    })
    navigate(ROUTES.LOGIN, { replace: true })
  }, [navigate])

  useEffect(() => {
    setUnauthorizedHandler(handleSessionExpired)
    return () => setUnauthorizedHandler(null)
  }, [handleSessionExpired])

  // Hidratar perfil al montar si existe un token válido en localStorage
  useEffect(() => {
    if (!token || user) {
      return undefined
    }

    if (isTokenExpired(token)) {
      removeToken()
      return undefined
    }

    const controller = new AbortController()

    profileService
      .getProfile({ signal: controller.signal })
      .then((profile) => {
        setUser(profile)
      })
      .catch((error) => {
        if (error?.code === 'ERR_CANCELED') return
        if (error?.response?.status !== 401) {
          removeToken()
          setTokenState(null)
          setUser(null)
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      })

    return () => controller.abort()
  }, [token, user])

  // Programar cierre automático al expirar el JWT
  useEffect(() => {
    if (!token) return undefined

    const expMs = getTokenExpirationMs(token)
    if (!expMs) return undefined

    const remainingMs = expMs - Date.now()
    if (remainingMs <= 0) {
      const immediateTimer = window.setTimeout(handleSessionExpired, 0)
      return () => window.clearTimeout(immediateTimer)
    }

    const timerId = window.setTimeout(handleSessionExpired, remainingMs)
    return () => window.clearTimeout(timerId)
  }, [token, handleSessionExpired])

  const login = useCallback(async (credentials) => {
    const { accessToken } = await authService.login(credentials)
    saveToken(accessToken)

    try {
      const profile = await profileService.getProfile()
      setTokenState(accessToken)
      setUser(profile)
      setLoading(false)
      return profile
    } catch (error) {
      removeToken()
      setTokenState(null)
      setUser(null)
      throw error
    }
  }, [])

  const register = useCallback(async (formData) => {
    return authService.register(formData)
  }, [])

  const logout = useCallback(
    ({ silent = false } = {}) => {
      removeToken()
      setTokenState(null)
      setUser(null)
      setLoading(false)
      if (!silent) {
        toast.success('Sesión cerrada correctamente.')
      }
      navigate(ROUTES.LOGIN, { replace: true })
    },
    [navigate],
  )

  const isAuthenticated = Boolean(token && !isTokenExpired(token))
  const isAdmin = useMemo(() => checkIsAdmin({ token, user }), [token, user])

  const value = useMemo(
    () => ({
      user,
      token,
      isAuthenticated,
      isAdmin,
      loading,
      login,
      register,
      logout,
    }),
    [user, token, isAuthenticated, isAdmin, loading, login, register, logout],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
