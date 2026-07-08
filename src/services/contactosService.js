// Capa de servicios para la entidad contacto + dato_contacto.
// Usa el cliente Supabase (que internamente usa fetch).
// RLS en la BD se encarga del filtrado por user_id: si user_id no coincide
// con auth.uid(), las policies de Supabase rechazan la operación.
//
// IMPORTANTE: las funciones que mutan datos reciben user_id explícitamente
// desde el hook de auth. Esto evita race conditions al leer la sesión del
// storage justo después del login.
import { supabase } from './supabaseClient.js'

const TABLA_CONTACTO = 'contacto'
const TABLA_DATO = 'dato_contacto'

// --- Contacto ---

export async function listarContactos() {
  const { data, error } = await supabase
    .from(TABLA_CONTACTO)
    .select('*')
    .order('id_contacto', { ascending: true })

  if (error) throw new Error(`No se pudieron listar contactos: ${error.message}`)
  return data ?? []
}

export async function crearContacto({ nombre, apellido }, userId) {
  if (!userId) throw new Error('No hay sesión activa. Inicia sesión.')

  const { data, error } = await supabase
    .from(TABLA_CONTACTO)
    .insert([{ nombre: nombre.trim(), apellido: apellido.trim(), user_id: userId }])
    .select()
    .single()

  if (error) throw new Error(`No se pudo crear el contacto: ${error.message}`)
  return data
}

// onDelete cascade en la BD se encarga de borrar los datos asociados.
export async function eliminarContacto(id_contacto) {
  const { error } = await supabase
    .from(TABLA_CONTACTO)
    .delete()
    .eq('id_contacto', id_contacto)

  if (error) throw new Error(`No se pudo eliminar el contacto: ${error.message}`)
}

// --- Dato de contacto ---

export async function listarDatosDeContacto(id_contacto) {
  const { data, error } = await supabase
    .from(TABLA_DATO)
    .select('*')
    .eq('id_contacto', id_contacto)
    .order('id_dato_contacto', { ascending: true })

  if (error) throw new Error(`No se pudieron listar datos: ${error.message}`)
  return data ?? []
}

export async function crearDatoContacto(dato, userId) {
  if (!userId) throw new Error('No hay sesión activa al insertar el dato.')

  // El modelo exige al menos uno entre correo / telefono / direccion.
  // El CHECK de la BD lo valida también del lado servidor.
  const payload = {
    id_contacto: dato.id_contacto,
    tipo: dato.tipo,
    correo: dato.correo?.trim() || null,
    telefono: dato.telefono?.trim() || null,
    direccion: dato.direccion?.trim() || null,
    user_id: userId
  }

  if (!payload.correo && !payload.telefono && !payload.direccion) {
    throw new Error('Debes ingresar al menos un correo, teléfono o dirección.')
  }

  const { data, error } = await supabase
    .from(TABLA_DATO)
    .insert([payload])
    .select()
    .single()

  if (error) throw new Error(`No se pudo agregar el dato: ${error.message}`)
  return data
}

export async function eliminarDatoContacto(id_dato_contacto) {
  const { error } = await supabase
    .from(TABLA_DATO)
    .delete()
    .eq('id_dato_contacto', id_dato_contacto)

  if (error) throw new Error(`No se pudo eliminar el dato: ${error.message}`)
}
