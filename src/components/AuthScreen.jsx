import { useState } from 'react'

// Pantalla de autenticación con tabs: Iniciar sesión / Registrarse
export default function AuthScreen({ onLogin, onRegistrar }) {
  const [modo, setModo] = useState('login') // 'login' | 'registro'
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [password2, setPassword2] = useState('')
  const [cargando, setCargando] = useState(false)
  const [error, setError] = useState(null)
  const [mensaje, setMensaje] = useState(null)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)
    setMensaje(null)

    if (!email || !password) {
      setError('Email y contraseña son obligatorios.')
      return
    }
    if (password.length < 6) {
      setError('La contraseña debe tener al menos 6 caracteres.')
      return
    }
    if (modo === 'registro' && password !== password2) {
      setError('Las contraseñas no coinciden.')
      return
    }

    setCargando(true)
    try {
      if (modo === 'login') {
        await onLogin(email, password)
      } else {
        await onRegistrar(email, password)
        setMensaje('Cuenta creada. Iniciando sesión…')
        // Si Confirm email está OFF, signUp también deja la sesión activa.
        // Si está ON, pediría confirmar el correo. En esta prueba está OFF.
      }
    } catch (err) {
      setError(err.message)
    } finally {
      setCargando(false)
    }
  }

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <h1>📇 Agenda de Contactos</h1>
        <p className="sub">TI3031 · Programación Front End</p>

        <div className="tabs" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={modo === 'login'}
            className={modo === 'login' ? 'tab activa' : 'tab'}
            onClick={() => { setModo('login'); setError(null); setMensaje(null) }}
          >
            Iniciar sesión
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={modo === 'registro'}
            className={modo === 'registro' ? 'tab activa' : 'tab'}
            onClick={() => { setModo('registro'); setError(null); setMensaje(null) }}
          >
            Registrarse
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="campo">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              required
            />
          </div>

          <div className="campo">
            <label htmlFor="password">Contraseña</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete={modo === 'login' ? 'current-password' : 'new-password'}
              minLength={6}
              required
            />
          </div>

          {modo === 'registro' && (
            <div className="campo">
              <label htmlFor="password2">Repetir contraseña</label>
              <input
                id="password2"
                type="password"
                value={password2}
                onChange={(e) => setPassword2(e.target.value)}
                autoComplete="new-password"
                minLength={6}
                required
              />
            </div>
          )}

          {error && <p className="msg error" role="alert">{error}</p>}
          {mensaje && <p className="msg ok" role="status">{mensaje}</p>}

          <button type="submit" className="btn primario full" disabled={cargando}>
            {cargando
              ? 'Procesando…'
              : modo === 'login' ? 'Entrar' : 'Crear cuenta'}
          </button>
        </form>
      </div>
    </div>
  )
}
