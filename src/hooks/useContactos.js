import { useEffect, useState, useCallback } from 'react'
import {
  listarContactos,
  crearContacto,
  eliminarContacto
} from '../services/contactosService.js'

// Hook que gestiona el estado de la lista de contactos y CRUD básico.
// Recibe userId desde useAuth para no depender de la sesión de Supabase
// (evita race conditions justo después del login).
export function useContactos(userId) {
  const [contactos, setContactos] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)

  const cargar = useCallback(async () => {
    setCargando(true)
    setError(null)
    try {
      const data = await listarContactos()
      setContactos(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setCargando(false)
    }
  }, [])

  useEffect(() => {
    cargar()
  }, [cargar])

  // Si cambia el userId (login/logout/otro usuario), recargamos.
  useEffect(() => {
    setContactos([])
    cargar()
  }, [userId, cargar])

  const agregar = async (payload) => {
    setError(null)
    try {
      const nuevo = await crearContacto(payload, userId)
      setContactos((prev) => [...prev, nuevo])
      return nuevo
    } catch (err) {
      setError(err.message)
      throw err
    }
  }

  const eliminar = async (id_contacto) => {
    setError(null)
    try {
      await eliminarContacto(id_contacto)
      setContactos((prev) => prev.filter((c) => c.id_contacto !== id_contacto))
    } catch (err) {
      setError(err.message)
      throw err
    }
  }

  return { contactos, cargando, error, agregar, eliminar, recargar: cargar }
}
