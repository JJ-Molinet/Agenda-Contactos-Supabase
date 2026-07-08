import { useState, useCallback } from 'react'
import { useAuth } from './hooks/useAuth.js'
import { useContactos } from './hooks/useContactos.js'
import ContactForm from './components/ContactForm.jsx'
import ContactList from './components/ContactList.jsx'
import ContactDetail from './components/ContactDetail.jsx'
import AuthScreen from './components/AuthScreen.jsx'
import { isSupabaseConfigured } from './services/supabaseClient.js'
import './styles/index.css'

export default function App() {
  const { user, cargando: cargandoAuth, login, registrar, logout } = useAuth()
  const { contactos, cargando, error, agregar, eliminar } = useContactos(user?.id)
  const [seleccionadoId, setSeleccionadoId] = useState(null)
  const contacto = contactos.find((c) => c.id_contacto === seleccionadoId) ?? null

  // Al cambiar de usuario, limpiamos la selección.
  if (seleccionadoId && !contacto) setSeleccionadoId(null)

  const handleLogout = useCallback(async () => {
    setSeleccionadoId(null)
    try {
      await logout()
    } catch (err) {
      // eslint-disable-next-line no-console
      console.error(err)
    }
  }, [logout])

  if (cargandoAuth) {
    return (
      <div className="auth-wrapper">
        <p className="msg">Cargando…</p>
      </div>
    )
  }

  if (!user) {
    return <AuthScreen onLogin={login} onRegistrar={registrar} />
  }

  return (
    <div className="app">
      <header className="app-header">
        <div>
          <h1>📇 Agenda de Contactos</h1>
          <p className="sub">TI3031 · Programación Front End · Sumativa 4</p>
        </div>
        <div className="user-info">
          <span className="user-email" title={user.email}>{user.email}</span>
          <button type="button" className="btn chico" onClick={handleLogout}>
            Cerrar sesión
          </button>
        </div>
      </header>

      {!isSupabaseConfigured && (
        <div className="alerta" role="alert">
          ⚠️ Supabase no está configurado. Copia <code>.env.example</code> a <code>.env</code>{' '}
          y rellena <code>VITE_SUPABASE_URL</code> y <code>VITE_SUPABASE_ANON_KEY</code>.
        </div>
      )}

      <main className="layout">
        <section className="col">
          <ContactForm onAgregar={agregar} />
          <ContactList
            contactos={contactos}
            cargando={cargando}
            error={error}
            onEliminar={eliminar}
            onSeleccionar={setSeleccionadoId}
            seleccionadoId={seleccionadoId}
          />
        </section>

        <section className="col">
          <ContactDetail
            contacto={contacto}
            userId={user.id}
            onCerrar={() => setSeleccionadoId(null)}
          />
        </section>
      </main>

      <footer className="app-footer">
        <small>Hecho con React + Vite + Supabase · {new Date().getFullYear()}</small>
      </footer>
    </div>
  )
}
