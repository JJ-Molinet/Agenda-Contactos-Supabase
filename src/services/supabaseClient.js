import { createClient } from '@supabase/supabase-js'

// Las variables VITE_* se exponen al cliente en build time.
// Asegúrate de copiar .env.example a .env y rellenarlas.
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  // Mensaje claro en consola y UI si faltan credenciales.
  // eslint-disable-next-line no-console
  console.error(
    '[Supabase] Faltan variables de entorno. Copia .env.example a .env y rellena VITE_SUPABASE_URL y VITE_SUPABASE_ANON_KEY.'
  )
}

// Opciones explícitas: persistSession y autoRefreshToken son true por defecto
// en el cliente web, pero las dejamos explícitas para que se vea la intención
// y para evitar problemas con builds de producción.
export const supabase = createClient(supabaseUrl ?? '', supabaseAnonKey ?? '', {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
    storage: window.localStorage,
    storageKey: 'sb-contactos-auth'
  }
})

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey)
