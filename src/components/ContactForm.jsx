import { useState } from 'react'
import { validarContacto } from '../services/validaciones.js'

export default function ContactForm({ onAgregar }) {
  const [nombre, setNombre] = useState('')
  const [apellido, setApellido] = useState('')
  const [errores, setErrores] = useState({})
  const [enviando, setEnviando] = useState(false)
  const [mensaje, setMensaje] = useState(null)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setMensaje(null)
    const errs = validarContacto({ nombre, apellido })
    setErrores(errs)
    if (Object.keys(errs).length > 0) return

    setEnviando(true)
    try {
      await onAgregar({ nombre, apellido })
      setNombre('')
      setApellido('')
      setMensaje({ tipo: 'ok', texto: 'Contacto agregado.' })
    } catch (err) {
      setMensaje({ tipo: 'error', texto: err.message })
    } finally {
      setEnviando(false)
    }
  }

  return (
    <form className="card form" onSubmit={handleSubmit} aria-label="Formulario de contacto">
      <h2>Nuevo contacto</h2>

      <div className="campo">
        <label htmlFor="nombre">Nombre *</label>
        <input
          id="nombre"
          type="text"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          maxLength={60}
          required
        />
        {errores.nombre && <span className="error">{errores.nombre}</span>}
      </div>

      <div className="campo">
        <label htmlFor="apellido">Apellido *</label>
        <input
          id="apellido"
          type="text"
          value={apellido}
          onChange={(e) => setApellido(e.target.value)}
          maxLength={60}
          required
        />
        {errores.apellido && <span className="error">{errores.apellido}</span>}
      </div>

      <button type="submit" className="btn primario" disabled={enviando}>
        {enviando ? 'Agregando…' : 'Agregar contacto'}
      </button>

      {mensaje && (
        <p className={mensaje.tipo === 'ok' ? 'msg ok' : 'msg error'} role="status">
          {mensaje.texto}
        </p>
      )}
    </form>
  )
}
