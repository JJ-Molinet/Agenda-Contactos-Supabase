import DatoForm from './DatoForm.jsx'
import { useDatosContacto } from '../hooks/useDatosContacto.js'

export default function ContactDetail({ contacto, userId, onCerrar }) {
  const { datos, cargando, error, agregar, eliminar } = useDatosContacto(contacto?.id_contacto, userId)

  if (!contacto) {
    return (
      <aside className="card vacio-det">
        <p>Selecciona un contacto de la lista para ver y editar sus datos.</p>
      </aside>
    )
  }

  return (
    <aside className="card detalle" aria-label="Detalle de contacto">
      <header>
        <h2>{contacto.nombre} {contacto.apellido}</h2>
        <button type="button" className="btn chico" onClick={onCerrar}>Cerrar</button>
      </header>

      {cargando && <p className="msg">Cargando datos…</p>}
      {error && <p className="msg error">{error}</p>}

      {!cargando && datos.length === 0 && (
        <p className="msg vacio">Este contacto aún no tiene datos. Agrega uno ↓</p>
      )}

      {datos.length > 0 && (
        <ul className="lista-datos">
          {datos.map((d) => (
            <li key={d.id_dato_contacto} className={`dato-item tipo-${d.tipo.toLowerCase()}`}>
              <span className="badge">{d.tipo}</span>
              <div className="dato-contenido">
                {d.correo && <div>📧 {d.correo}</div>}
                {d.telefono && <div>📞 {d.telefono}</div>}
                {d.direccion && <div>🏠 {d.direccion}</div>}
              </div>
              <button
                type="button"
                className="btn peligro chico"
                onClick={() => {
                  if (confirm('¿Eliminar este dato?')) eliminar(d.id_dato_contacto)
                }}
              >
                Quitar
              </button>
            </li>
          ))}
        </ul>
      )}

      <DatoForm onAgregar={agregar} />
    </aside>
  )
}
