export default function ContactList({ contactos, cargando, error, onEliminar, onSeleccionar, seleccionadoId }) {
  if (cargando) return <p className="msg">Cargando contactos…</p>
  if (error) return <p className="msg error">Error: {error}</p>
  if (contactos.length === 0) {
    return <p className="msg vacio">No hay contactos. Agrega uno con el formulario ➜</p>
  }

  return (
    <ul className="lista-contactos" aria-label="Lista de contactos">
      {contactos.map((c) => (
        <li
          key={c.id_contacto}
          className={`contacto-item ${seleccionadoId === c.id_contacto ? 'activo' : ''}`}
        >
          <button
            type="button"
            className="contacto-nombre"
            onClick={() => onSeleccionar(c.id_contacto)}
          >
            <strong>{c.nombre} {c.apellido}</strong>
            <span className="contacto-id">#{c.id_contacto}</span>
          </button>
          <button
            type="button"
            className="btn peligro chico"
            onClick={() => {
              if (confirm(`¿Eliminar a ${c.nombre} ${c.apellido}? Sus datos también se borrarán.`)) {
                onEliminar(c.id_contacto)
              }
            }}
            aria-label={`Eliminar ${c.nombre} ${c.apellido}`}
          >
            Eliminar
          </button>
        </li>
      ))}
    </ul>
  )
}
