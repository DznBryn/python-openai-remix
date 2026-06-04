import { fetchLocationLatest } from "~/lib/openaq.server";
import type { Route } from "../+types/root";
import { fetchWeather } from "~/lib/openmeteo.server";
import { useLoaderData } from "react-router";
import type { FetchWeatherResponse } from "~/lib/openmeteo.types";

export async function loader({ params }: Route.LoaderArgs) {
    const { locationId } = params as { locationId?: string };

    if (!locationId) {
        throw new Response("Location ID is required", { status: 400 });
    }

    const latestAirQuality = await fetchLocationLatest(locationId);
    const coordinates = latestAirQuality?.results?.[0]?.coordinates;
// console.log("Fetched latest air quality data:", latestAirQuality);
console.dir(latestAirQuality, { depth: null });
    let weather: null | FetchWeatherResponse = null;

    if (coordinates?.latitude && coordinates?.longitude) {
        weather = await fetchWeather({
            latitude: coordinates.latitude,
            longitude: coordinates.longitude,
        });
    }
    console.log("Fetched weather data:", weather);
    return {
        locationId,
        latestAirQuality,
        weather,
    }

}

export default function LocationDetailPage() {
    const { locationId, latestAirQuality, weather } = useLoaderData<typeof loader>();

    const measurements = latestAirQuality?.results ?? [];

    return (
        <section>
            <h2>Location Detail</h2>
            <p>Location ID: {locationId}</p>

            <h3>Latest Air Quality</h3>

            {measurements.length === 0 ? (
                <p>No latest measurements found.</p>
            ) : (
                <table>
                    <thead>
                        <tr>
                            <th>Parameter</th>
                            <th>Value</th>
                            <th>Unit</th>
                            <th>Datetime</th>
                        </tr>
                    </thead>
                    <tbody>
                        {measurements.map((item: any) => (
                            <tr key={`${item.parameter?.id}-${item.datetime?.utc}`}>
                                <td>{item.parameter?.name}</td>
                                <td>{item.value}</td>
                                <td>{item.unit}</td>
                                <td>{item.datetime?.local}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}

            <h3>Current Weather</h3>

            {!weather ? (
                <p>No weather data found for this location.</p>
            ) : (
                <ul>
                    <li>Temperature: {weather.current?.temperature_2m}</li>
                    <li>Humidity: {weather.current?.relative_humidity_2m}</li>
                    <li>Wind Speed: {weather.current?.wind_speed_10m}</li>
                </ul>
            )}
        </section>
    )
}