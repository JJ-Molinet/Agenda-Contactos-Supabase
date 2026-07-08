-- =====================================================================
-- Schema completo de la app (fresh install)
-- Ejecutar UNA sola vez en Supabase > SQL Editor > New query > Run
-- Crea: tablas, índices, RLS por usuario y auth habilitado.
-- =====================================================================

-- 1) Tablas
create table if not exists public.contacto (
  id_contacto integer generated always as identity primary key,
  nombre      varchar(60)  not null,
  apellido    varchar(60)  not null
);

create table if not exists public.dato_contacto (
  id_dato_contacto integer generated always as identity primary key,
  id_contacto      integer     not null,
  tipo             varchar(20) not null check (tipo in ('Personal', 'Trabajo', 'Casa')),
  correo           varchar(120),
  telefono         varchar(20),
  direccion        text,

  constraint fk_dato_contacto_contacto
    foreign key (id_contacto)
    references public.contacto (id_contacto)
    on delete cascade,

  constraint chk_al_menos_un_dato
    check (
      correo is not null
      or telefono is not null
      or direccion is not null
    )
);

-- 2) RLS: cada usuario autenticado solo accede a SUS filas.
--    user_id se asigna desde la app al insertar (la app usa
--    el uid de la sesión activa).
alter table public.contacto       enable row level security;
alter table public.dato_contacto  enable row level security;

drop policy if exists "user_owns_contacto"      on public.contacto;
drop policy if exists "user_owns_dato_contacto" on public.dato_contacto;
drop policy if exists "anon_all_contacto"        on public.contacto;
drop policy if exists "anon_all_dato_contacto"   on public.dato_contacto;

-- user_id se agrega solo si la tabla no lo tiene (idempotente).
alter table public.contacto
  add column if not exists user_id uuid references auth.users(id) on delete cascade;

alter table public.dato_contacto
  add column if not exists user_id uuid references auth.users(id) on delete cascade;

create policy "user_owns_contacto"
  on public.contacto
  for all
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "user_owns_dato_contacto"
  on public.dato_contacto
  for all
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- 3) Índices
create index if not exists idx_dato_contacto_id_contacto on public.dato_contacto (id_contacto);
create index if not exists idx_contacto_user_id          on public.contacto      (user_id);
create index if not exists idx_dato_contacto_user_id     on public.dato_contacto (user_id);

-- 4) Verificación
select
  (select count(*) from public.contacto)      as contactos,
  (select count(*) from public.dato_contacto) as datos,
  (select rowsecurity from pg_tables where schemaname='public' and tablename='contacto')      as rls_contacto,
  (select rowsecurity from pg_tables where schemaname='public' and tablename='dato_contacto') as rls_dato;
