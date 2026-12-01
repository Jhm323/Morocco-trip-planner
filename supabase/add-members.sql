-- Run once in the Supabase SQL editor AFTER the trip_sync migration has deployed.
-- Replace both emails with the ones you'll sign in with. Don't commit your real emails.
with new_trip as (
  insert into public.trips (name) values ('Morocco Trip') returning id
)
insert into public.trip_members (trip_id, email)
select new_trip.id, lower(member_email)
from new_trip, unnest(array['traveler-a@example.com', 'traveler-b@example.com']) as member_email;
