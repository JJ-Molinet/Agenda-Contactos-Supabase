# Agenda de Contactos

SPA en React + Vite + Supabase para gestionar contactos y sus datos (correo, teléfono, dirección) con tipo Personal / Trabajo / Casa. Cada usuario ve solo sus contactos.

## Stack

- React 18
- Vite 5
- Supabase (Auth + Postgres + RLS)

## Setup

```bash
npm install
cp .env.example .env       # rellenar VITE_SUPABASE_URL y VITE_SUPABASE_ANON_KEY
```

Base de datos: en Supabase > SQL Editor, correr `supabase/schema.sql` (crea tablas + RLS por usuario + auth).

```bash
npm run dev
```

Abrir http://localhost:5173

## Scripts

- `npm run dev` — dev server
- `npm run build` — build de producción
- `npm run preview` — servir el build localmente

## Estructura

```
src/
├── components/     ← ContactForm, ContactList, ContactDetail, DatoForm, AuthScreen
├── hooks/          ← useAuth, useContactos, useDatosContacto
├── services/       ← supabaseClient, contactosService, validaciones
└── styles/         ← CSS modular (base, layout, components)
supabase/
└── schema.sql    ← tablas + RLS por usuario + auth (run único)
```

## Cumplimiento rúbrica

| Criterio | Dónde |
|---|---|
| 3.1.1 Identifica elementos de un Framework JS | Componentes, hooks y servicios separados por capas |
| 3.1.2 Codifica componentes en JS basado en Framework | 5 componentes React reutilizables |
| 3.1.4 Carga datos desde API con fetch/axios | `contactosService.js` (cliente Supabase usa fetch) |
