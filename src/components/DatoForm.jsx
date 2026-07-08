import { useState } from 'react'
import { TIPOS_DATO, validarDatoContacto } from '../services/validaciones.js'

export default function DatoForm({ onAgregar }) {
  const [tipo, setTipo] = useState('Personal')
  const [correo, setCorreo] = useState('')
  const [telefono, setTelefono] = useState('')
  const [direccion, setDireccion] = useState('')
  const [errores, setErrores] = useState({})
  const [enviando, setEnviando] = useState(false)
  const [mensaje, setMensaje] = useState(null)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setMensaje(null)
    const errs = validarDatoContacto({ tipo, correo, telefono, direccion })
    setErrores(errs)
    if (Object.keys(errs).length > 0) return

    setEnviando(true)
    try {
      await onAgregar({ tipo, correo, telefono, direccion })
      setCorreo('')
      setTelefono('')
      setDireccion('')
      setMensaje({ tipo: 'ok', texto: 'Dato agregado.' })
    } catch (err) {
      setMensaje({ tipo: 'error', texto: err.message })
    } finally {
      setEnviando(false)
    }
  }

  return (
    <form className="card form" onSubmit={handleSubmit} aria-label="Formulario de dato de contacto">
      <h3>Agregar dato de contacto</h3>
      <p className="ayuda">Ingresa al menos uno: correo, teléfono o dirección.</p>

      <div className="campo">
        <label htmlFor="tipo">Tipo *</label>
        <select id="tipo" value={tipo} onChange={(e) => setTipo(e.target.value)}>
          {TIPOS_DATO.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
      </div>

      <div className="campo">
        <label htmlFor="correo">Correo</label>
        <input id="correo" type="email" value={correo} onChange={(e) => setCorreo(e.target.value)} maxLength={120} />
        {errores.correo && <span className="error">{errores.correo}</span>}
      </div>

      <div className="campo">
        <label htmlFor="telefono">Teléfono</label>
        <input id="telefono" type="tel" value={telefono} onChange={(e) => setTelefono(e.target.value)} maxLength={20} />
        {errores.telefono && <span className="error">{errores.telefono}</span>}
      </div>

      <div className="campo">
        <label htmlFor="direccion">Dirección</label>
        <input id="direccion" type="text" value={direccion} onChange={(e) => setDireccion(e.target.value)} maxLength={200} />
        {errores.direccion && <span className="error">{errores.direccion}</span>}
      </div>

      {errores.general && <p className="msg error">{errores.general}</p>}

      <button type="submit" className="btn primario" disabled={enviando}>
        {enviando ? 'Agregando…' : 'Agregar dato'}
      </button>

      {mensaje && (
        <p className={mensaje.tipo === 'ok' ? 'msg ok' : 'msg error'} role="status">
          {mensaje.texto}
        </p>
      )}
    </form>
  )
}
