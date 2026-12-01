-- Explicit table privileges for signed-in users. Row level security still limits
-- every query to members of the trip; these grants only let the API reach the tables.
-- Safe to run more than once.
grant usage on schema public to authenticated;
grant select, update on public.trips to authenticated;
grant select on public.trip_members to authenticated;
grant select, insert on public.trip_events to authenticated;

-- Signed-out visitors never need these tables.
revoke all on public.trips, public.trip_members, public.trip_events from anon;
