-- Histórico de ajustes por peça (rode no SQL Editor do Supabase)
create table stock_adjustments (
  id bigint generated always as identity primary key,
  stock_id bigint not null references stock(id) on delete cascade,
  data date not null default current_date,
  tipo text not null,            -- Barra, Manga, Cintura, Lavagem...
  onde text not null default 'Interno' check (onde in ('Interno','Manutenção externa')),
  descr text,
  custo numeric(10,2),
  created_at timestamptz not null default now()
);
create index on stock_adjustments (stock_id);
alter table stock_adjustments enable row level security;
create policy "logado acessa" on stock_adjustments for all to authenticated using (true) with check (true);
