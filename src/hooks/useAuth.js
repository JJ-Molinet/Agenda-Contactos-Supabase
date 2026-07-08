import { useEffect, useState, useCallback } from 'react'
import { supabase } from '../services/supabaseClient.js'

// Hook que expone la sesión actual y helpers de auth.
// onAuthChange permite a componentes reaccionar al login/logout.
export function useAuth() {
  const [session, setSession] = useState(null)
  const [cargando, setCargando] = useState(true)

  useEffect(() => {
    // Carga sesión inicial
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session ?? null)
      setCargando(false)
    })

    // Escucha cambios (login, logout, token refresh)
    const { data: sub } = supabase.auth.onAuthStateChange((_event, newSession) => {
      setSession(newSession ?? null)
    })

    return () => sub.subscription.unsubscribe()
  }, [])

  const registrar = useCallback(async (email, password) => {
    const { data, error } = await supabase.auth.signUp({ email, password })
    if (error) throw new Error(`No se pudo registrar: ${error.message}`)
    return data
  }, [])

  const login = useCallback(async (email, password) => {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) throw new Error(`No se pudo iniciar sesión: ${error.message}`)
    return data
  }, [])

  const logout = useCallback(async () => {
    const { error } = await supabase.auth.signOut()
    if (error) throw new Error(`No se pudo cerrar sesión: ${error.message}`)
  }, [])

  return {
    session,
    user: session?.user ?? null,
    cargando,
    registrar,
    login,
    logout
  }
}
