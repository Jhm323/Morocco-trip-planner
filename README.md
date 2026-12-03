# Destination Trip Planner

A mobile-first planner for two people planning a trip together, set up with mock data for a
15-day Morocco itinerary (Marrakech, the High Atlas, Fes and Casablanca, with an
optional Essaouira add-on). Both travelers sign in, and changes sync live between
phones, including edits made offline.

- **Days**: day-by-day itinerary with booked status and confirmation numbers
- **To-do**: planning checklist grouped by when each task is due
- **Budget**: editable line items against a target
- **Ideas**: researched treks and activities with links, filterable by region; vote on them, schedule them on a day and pin them on the map
- **Explore**: map of the route with activity pins and a numbered activity timeline, region guides, and a reading list of guidebooks and trek operators

Built with React, TypeScript, Vite, Leaflet (OpenStreetMap) and Supabase.

## Running it

```sh
npm install
npm run dev       # local dev server
npm test          # unit tests
npm run build     # typecheck + production build
```

Without Supabase settings the app runs in local-only mode, saving to the browser.

## Make it yours

- **Names and title**: `src/config/tripConfig.ts`
- **Starting itinerary, budget and checklist**: `src/data/seedDays.ts` and `src/data/seedLists.ts`
- **Activity ideas and their map locations**: `src/data/seedIdeas.ts` and `src/data/ideaLocations.ts`
- **Route on the map**: `src/data/route.ts`
- **Region guides and reading list**: `src/data/regionGuides.ts` and `src/data/resources.ts`

The seed data is only the starting point. Once synced, the live trip lives in Supabase.

## How sync works

Every change is stored as a small event in a `trip_events` table, and each device
replays the log on top of a starting snapshot, so edits from both travelers merge
instead of overwriting each other. Actions are idempotent ("set", not "toggle") so
replaying is safe. Offline edits wait in a queue and send when the connection returns,
and a cached copy lets the app open without signal. Row level security limits every
read and write to the trip's listed members.

## Supabase setup

1. Create a project at supabase.com.
2. Apply the files in `supabase/migrations/`, in order. Either connect this repo under
   Project Settings > Integrations > GitHub (working directory `.`) and push to `main`,
   or paste each file into the SQL editor. Use one method, not both.
3. Put your two emails in `supabase/add-members.sql` (don't commit them) and run it in
   the SQL editor.
4. Create both accounts under Authentication > Users > Add user, with a password and
   "Auto Confirm User" ticked. Then turn off new sign-ups under Authentication > Sign In / Providers.
5. Authentication > URL Configuration: set Site URL to your deployed URL, and add
   `http://localhost:5173` under Redirect URLs (used by the "forgot password" email link).
6. Copy the project URL and the publishable key from Project Settings > API into
   `.env.local` (see `.env.example`) and into your host's environment variables
   (`VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY`). Never use the secret key in this app.
7. Sign in first on the device whose local plan you want to keep; it becomes the shared
   starting point.

## Notes

Prices, opening hours and links in the seed data were researched in late 2026 and will
drift; check them before booking.
