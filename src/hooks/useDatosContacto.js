import { useEffect, useState, useCallback } from 'react'
import {
  listarDatosDeContacto,
  crearDatoContacto,
  eliminarDatoContacto
} from '../services/contactosService.js'

export function useDatosContacto(id_contacto, userId) {
  const [datos, setDatos] = useState([])
  const [cargando, setCargando] = useState(false)
  const [error, setError] = useState(null)

  const cargar = useCallback(async () => {
    if (id_contacto == null) {
      setDatos([])
      return
    }
    setCargando(true)
    setError(null)
    try {
      const data = await listarDatosDeContacto(id_contacto)
      setDatos(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setCargando(false)
    }
  }, [id_contacto])

  useEffect(() => {
    cargar()
  }, [cargar])

  const agregar = async (payload) => {
    setError(null)
    try {
      const nuevo = await crearDatoContacto({ ...payload, id_contacto }, userId)
      setDatos((prev) => [...prev, nuevo])
      return nuevo
    } catch (err) {
      setError(err.message)
      throw err
    }
  }

  const eliminar = async (id_dato_contacto) => {
    setError(null)
    try {
      await eliminarDatoContacto(id_dato_contacto)
      setDatos((prev) => prev.filter((d) => d.id_dato_contacto !== id_dato_contacto))
    } catch (err) {
      setError(err.message)
      throw err
    }
  }

  return { datos, cargando, error, agregar, eliminar, recargar: cargar }
}
