// Validaciones del lado cliente (la BD también valida con CHECK).
export const TIPOS_DATO = ['Personal', 'Trabajo', 'Casa']

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
// Acepta formatos con o sin +, espacios y largo razonable.
const TEL_RE = /^[+0-9 ()\-]{6,20}$/

export function validarContacto({ nombre, apellido }) {
  const errores = {}
  if (!nombre || !nombre.trim()) errores.nombre = 'El nombre es obligatorio.'
  else if (nombre.trim().length > 60) errores.nombre = 'Máximo 60 caracteres.'

  if (!apellido || !apellido.trim()) errores.apellido = 'El apellido es obligatorio.'
  else if (apellido.trim().length > 60) errores.apellido = 'Máximo 60 caracteres.'

  return errores
}

export function validarDatoContacto({ tipo, correo, telefono, direccion }) {
  const errores = {}
  if (!tipo || !TIPOS_DATO.includes(tipo)) {
    errores.tipo = `Tipo debe ser uno de: ${TIPOS_DATO.join(', ')}.`
  }

  const tieneCorreo = correo && correo.trim().length > 0
  const tieneTel = telefono && telefono.trim().length > 0
  const tieneDir = direccion && direccion.trim().length > 0

  if (!tieneCorreo && !tieneTel && !tieneDir) {
    errores.general = 'Ingresa al menos un correo, teléfono o dirección.'
  }

  if (tieneCorreo && !EMAIL_RE.test(correo.trim())) {
    errores.correo = 'Correo no tiene un formato válido.'
  }

  if (tieneTel && !TEL_RE.test(telefono.trim())) {
    errores.telefono = 'Teléfono no tiene un formato válido.'
  }

  if (tieneDir && direccion.trim().length > 200) {
    errores.direccion = 'Dirección demasiado larga (máx. 200).'
  }

  return errores
}
