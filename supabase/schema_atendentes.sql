-- Atendentes, PIN e administradora (rode no SQL Editor do Supabase)
-- OBS.: rascunho para quando o sistema for ligado ao banco. Será revisado e testado nessa etapa.
create extension if not exists pgcrypto;

create table attendants (
  id bigint generated always as identity primary key,
  nome text not null unique,
  pin_hash text not null,                 -- nunca o PIN em texto
  ativo boolean not null default true,
  created_at timestamptz not null default now()
);

-- quem é administradora (a chefe): ligada ao usuário do Supabase Auth
create table app_admins (user_id uuid primary key references auth.users(id) on delete cascade);

-- quem fez cada venda (guarda também o nome, caso a atendente seja removida)
alter table rentals
  add column attendant_id bigint references attendants(id) on delete set null,
  add column attendant_nome text,
  add column attended_at timestamptz;

alter table attendants enable row level security;
alter table app_admins enable row level security;

-- lista pública SEM o pin_hash
create view attendants_public as select id, nome, ativo from attendants;
grant select on attendants_public to authenticated;

create function is_admin() returns boolean language sql security definer stable
as $$ select exists (select 1 from app_admins where user_id = auth.uid()) $$;

-- só a administradora cadastra, altera e remove atendentes
create policy "admin gerencia atendentes" on attendants for all to authenticated
  using (is_admin()) with check (is_admin());

-- confere o PIN no servidor, sem expor o hash
create function verify_attendant_pin(p_id bigint, p_pin text) returns boolean
language sql security definer as $$
  select exists (select 1 from attendants where id = p_id and ativo and pin_hash = crypt(p_pin, pin_hash))
$$;

-- a administradora define/troca o PIN de uma atendente
create function set_attendant_pin(p_id bigint, p_pin text) returns void
language plpgsql security definer as $$
begin
  if not is_admin() then raise exception 'apenas a administradora'; end if;
  if p_pin !~ '^[0-9]{4}$' then raise exception 'PIN deve ter 4 números'; end if;
  update attendants set pin_hash = crypt(p_pin, gen_salt('bf')) where id = p_id;
end $$;
