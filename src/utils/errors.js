const CONTEXT_MESSAGES = {
  login: {
    400: 'Revisa los datos introducidos para iniciar sesión.',
    401: 'Usuario o contraseña incorrectos.',
  },
  register: {
    400: 'Datos inválidos. Verifica que la fecha de nacimiento tenga el formato DD/MM/AAAA.',
    409: 'Ese nombre de usuario ya existe. Elige otro diferente.',
    422: 'Faltan campos obligatorios para completar el registro.',
  },
  profile: {
    404: 'No se encontró el perfil del usuario.',
  },
  centers: {
    404: 'No se encontraron centros médicos.',
  },
  createCenter: {
    400: 'Los datos del centro no son válidos.',
    409: 'Ya existe un centro con ese nombre.',
    422: 'El nombre y la dirección del centro son obligatorios.',
  },
  createAppointment: {
    400: 'Fecha no válida o centro inexistente. Las citas deben ser en horas en punto.',
    409: 'Esa franja acaba de ser ocupada, elige otra.',
    422: 'Debes indicar un centro y una fecha para crear la cita.',
  },
  deleteAppointment: {
    400: 'El formato de la fecha de la cita no es válido.',
    401: 'No puedes cancelar una cita que no es tuya.',
    404: 'La cita indicada no existe o ya fue cancelada.',
    422: 'Faltan datos obligatorios para cancelar la cita.',
  },
  appointments: {
    400: 'La fecha seleccionada no tiene un formato válido.',
  },
}

const DEFAULT_STATUS_MESSAGES = {
  400: 'La solicitud contiene datos no válidos.',
  401: 'Tu sesión no es válida o ha caducado. Inicia sesión de nuevo.',
  403: 'No tienes permisos para realizar esta acción.',
  404: 'No se encontró el recurso solicitado.',
  409: 'Conflicto con los datos existentes.',
  422: 'Faltan campos obligatorios.',
}

export function mapApiError(error, context = 'default') {
  if (!error) {
    return 'Ha ocurrido un error inesperado.'
  }

  if (error.code === 'ERR_CANCELED') {
    return ''
  }

  if (error.code === 'ECONNABORTED') {
    return 'La petición ha tardado demasiado. Inténtalo de nuevo.'
  }

  if (!error.response) {
    return 'No se pudo conectar con el servidor. Comprueba tu conexión o que la API esté activa.'
  }

  const { status, data } = error.response
  const contextMap = CONTEXT_MESSAGES[context]

  if (contextMap && contextMap[status]) {
    return contextMap[status]
  }

  if (DEFAULT_STATUS_MESSAGES[status]) {
    return DEFAULT_STATUS_MESSAGES[status]
  }

  if (status >= 500) {
    return 'Error interno del servidor. Inténtalo más tarde.'
  }

  if (typeof data?.error === 'string' && data.error.trim()) {
    return data.error
  }

  if (typeof data?.msg === 'string' && data.msg.trim()) {
    return data.msg
  }

  return 'Ha ocurrido un error inesperado. Inténtalo de nuevo.'
}
