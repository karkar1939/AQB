# Supabase setup

1. Create a Supabase project and run `schema.sql` in its SQL Editor.
2. Set the project URL and anon/public key in `supabase-config.js`. The anon key is intended for browser use; never use the service-role key there.
3. Deploy `functions/refresh-air-quality` as an Edge Function.
4. In the function's secrets, set `OPEN_METEO_REFRESH_TOKEN` to a long random value. Supabase supplies `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` to the function.
5. Schedule the function hourly in the Supabase Dashboard. Send `Authorization: Bearer <OPEN_METEO_REFRESH_TOKEN>` with the scheduled request.

The function stores hourly Open-Meteo/CAMS readings. The browser reads stored values and historical statistics through the anon key under the table's read-only RLS policy. Before the first scheduled run, current pages use Open-Meteo directly and the history page uses its historical API. The site also refreshes its displayed data every 15 minutes while open.
