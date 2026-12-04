import { ADMIN_USERNAME } from '@/config/constants'
import { decodeToken } from '@/utils/tokenStorage'

export function isAdmin({ token = null, user = null } = {}) {
  const payload = token ? decodeToken(token) : null

  if (payload) {
    if (payload.is_admin === true) return true
    if (typeof payload.role === 'string' && payload.role.toLowerCase() === 'admin') {
      return true
    }
    if (
      Array.isArray(payload.roles) &&
      payload.roles.some((role) => String(role).toLowerCase() === 'admin')
    ) {
      return true
    }
  }

  const username = user?.username || payload?.sub || ''
  return username.toLowerCase() === ADMIN_USERNAME
}
