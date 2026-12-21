create table if not exists public.user_workspace (
  owner_id uuid primary key references auth.users(id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.user_workspace enable row level security;
drop policy if exists workspace_select_own on public.user_workspace;
create policy workspace_select_own on public.user_workspace for select to authenticated using (owner_id = (select auth.uid()));
drop policy if exists workspace_insert_own on public.user_workspace;
create policy workspace_insert_own on public.user_workspace for insert to authenticated with check (owner_id = (select auth.uid()));
drop policy if exists workspace_update_own on public.user_workspace;
create policy workspace_update_own on public.user_workspace for update to authenticated using (owner_id = (select auth.uid())) with check (owner_id = (select auth.uid()));
drop policy if exists workspace_delete_own on public.user_workspace;
create policy workspace_delete_own on public.user_workspace for delete to authenticated using (owner_id = (select auth.uid()));
grant select, insert, update, delete on public.user_workspace to authenticated;

create table if not exists public.ai_requests (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);
create index if not exists ai_requests_owner_created_idx on public.ai_requests(owner_id, created_at desc);
alter table public.ai_requests enable row level security;
drop policy if exists ai_requests_select_own on public.ai_requests;
create policy ai_requests_select_own on public.ai_requests for select to authenticated using (owner_id = (select auth.uid()));
drop policy if exists ai_requests_insert_own on public.ai_requests;
create policy ai_requests_insert_own on public.ai_requests for insert to authenticated with check (owner_id = (select auth.uid()));
grant select, insert on public.ai_requests to authenticated;
