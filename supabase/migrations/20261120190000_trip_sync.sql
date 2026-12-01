-- Morocco trip planner: shared trip storage.
-- Deployed by the Supabase GitHub integration on push to main.
-- After it runs, add the trip and its members with supabase/add-members.sql (kept out of migrations so emails aren't committed).

-- One row per trip. `base` is the starting snapshot; every later change is an event.
create table public.trips (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  base jsonb,
  created_at timestamptz not null default now()
);

-- Who may read and edit a trip, by sign-in email (lowercase).
create table public.trip_members (
  trip_id uuid not null references public.trips (id) on delete cascade,
  email text not null check (email = lower(email)),
  primary key (trip_id, email)
);

-- Append-only log of changes. Each device replays it in id order.
create table public.trip_events (
  id bigint generated always as identity primary key,
  trip_id uuid not null references public.trips (id) on delete cascade,
  client_event_id uuid not null unique,
  action jsonb not null check (jsonb_typeof(action) = 'object' and action ? 'type'),
  author_email text not null default lower(auth.jwt() ->> 'email'),
  created_at timestamptz not null default now()
);

create index trip_events_trip_id_id_idx on public.trip_events (trip_id, id);

-- Security definer so policies can check membership without recursive RLS.
create function public.is_trip_member(target uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.trip_members
    where trip_id = target and email = lower(auth.jwt() ->> 'email')
  );
$$;

revoke all on function public.is_trip_member(uuid) from public, anon;
grant execute on function public.is_trip_member(uuid) to authenticated;

alter table public.trips enable row level security;
alter table public.trip_members enable row level security;
alter table public.trip_events enable row level security;

create policy "members read their trip"
  on public.trips for select to authenticated
  using (public.is_trip_member(id));

-- The starting snapshot can be written once, by the first member to sign in.
create policy "members set the starting snapshot once"
  on public.trips for update to authenticated
  using (public.is_trip_member(id) and base is null)
  with check (public.is_trip_member(id));

create policy "members see their own membership"
  on public.trip_members for select to authenticated
  using (email = lower(auth.jwt() ->> 'email'));

create policy "members read trip events"
  on public.trip_events for select to authenticated
  using (public.is_trip_member(trip_id));

create policy "members add trip events as themselves"
  on public.trip_events for insert to authenticated
  with check (
    public.is_trip_member(trip_id)
    and author_email = lower(auth.jwt() ->> 'email')
  );

-- No update/delete policies: the event log can't be rewritten from the app.

-- Live updates between phones.
alter publication supabase_realtime add table public.trip_events;
