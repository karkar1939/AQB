create table if not exists public.air_quality_stats (
  observed_at timestamptz primary key,
  air_values jsonb not null,
  weather_values jsonb not null,
  source text not null default 'Open-Meteo · CAMS ENSEMBLE',
  inserted_at timestamptz not null default now()
);

create index if not exists air_quality_stats_observed_at_desc
  on public.air_quality_stats (observed_at desc);

alter table public.air_quality_stats enable row level security;
drop policy if exists "Public can read air quality statistics" on public.air_quality_stats;
create policy "Public can read air quality statistics"
  on public.air_quality_stats for select to anon using (true);
-- Writes are restricted to the Edge Function's service-role key.

-- Schedule the Edge Function hourly from Supabase Dashboard > Edge Functions >
-- refresh-air-quality > Schedules. Set OPEN_METEO_REFRESH_TOKEN as a function
-- secret and use it as the Authorization bearer token in the schedule.
