import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const city = { latitude: 42.8746, longitude: 74.5698, timezone: "Asia/Bishkek" };
const airUrl = new URL("https://air-quality-api.open-meteo.com/v1/air-quality");
Object.entries({ ...city, current: "european_aqi,pm10,pm2_5,carbon_monoxide,nitrogen_dioxide,sulphur_dioxide,ozone" })
  .forEach(([key, value]) => airUrl.searchParams.set(key, String(value)));
const weatherUrl = new URL("https://api.open-meteo.com/v1/forecast");
Object.entries({ ...city, current: "temperature_2m,relative_humidity_2m,wind_speed_10m" })
  .forEach(([key, value]) => weatherUrl.searchParams.set(key, String(value)));

Deno.serve(async (request) => {
  const token = Deno.env.get("OPEN_METEO_REFRESH_TOKEN");
  if (!token || request.headers.get("Authorization") !== `Bearer ${token}`) {
    return new Response("Unauthorized", { status: 401 });
  }
  try {
    const [airResponse, weatherResponse] = await Promise.all([fetch(airUrl), fetch(weatherUrl)]);
    if (!airResponse.ok || !weatherResponse.ok) throw new Error("Provider request failed");
    const [air, weather] = await Promise.all([airResponse.json(), weatherResponse.json()]);
    const { error } = await createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
    ).from("air_quality_stats").upsert({
      observed_at: new Date(Date.parse(air.current.time) - (air.utc_offset_seconds ?? 0) * 1000).toISOString(),
      air_values: air.current,
      weather_values: weather.current,
      source: "Open-Meteo · CAMS ENSEMBLE"
    });
    if (error) throw error;
    return Response.json({ stored: true, observed_at: air.current.time });
  } catch (error) {
    console.error(error);
    return Response.json({ error: "Could not refresh air quality data" }, { status: 502 });
  }
});
