import type { FetchWeatherResponse } from "./openmeteo.types";

const OPEN_METEO_BASE_URL = "https://api.open-meteo.com/v1/forecast";

function handleApiError(response: Response, message: string) {
  if (!response.ok) {
    throw new Response(`${message}`, {
      status: response.status,
    });
  }
}

export async function fetchWeather({
  latitude,
  longitude,
}: {
  latitude: number;
  longitude: number;
}): Promise<FetchWeatherResponse>{
  const url = new URL(OPEN_METEO_BASE_URL);

  url.searchParams.set("latitude", String(latitude));
  url.searchParams.set("longitude", String(longitude));
  url.searchParams.set(
    "current",
    "temperature_2m,relative_humidity_2m,wind_speed_10m",
  );

  const response = await fetch(String(url));

  handleApiError(response, `Failed to fetch weather data: ${response.status}`);
  
  return (await response.json()) as Promise<FetchWeatherResponse>;
}
