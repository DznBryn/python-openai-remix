import { fetchLocations } from "~/lib/openaq.server";
import type { Route } from "../+types/root";
import { Form, Link, useLoaderData, useNavigation } from "react-router";
import type { OpenAQLocation } from "~/lib/openaq.types";

export async function loader({ request }: Route.LoaderArgs) {
    const url = new URL(request.url);

    const country = url.searchParams.get("country") || "US";
    const page = Number(url.searchParams.get("page") || "1");

    const data = await fetchLocations({ country, page, limit: 30 });
    // console.log("Fetched locations:", data);
    return {
        country,
        page,
        locations: data.results,
        meta: data.meta,
    }
}

export default function LocationsPage() {
    const { country, page, locations, meta } = useLoaderData<typeof loader>();
    const navigation = useNavigation();

    const isLoading = navigation.state === "loading";

    return (
        <section>
            <h2>Locations in {country}</h2>

            <Form method="get" style={{ marginBottom: "16px" }}>
                <label>
                    Country Code:
                    <input
                        name="country"
                        defaultValue={country}
                        placeholder="e.g. US, CA, GB"
                        style={{
                            marginLeft: "8px",
                            textTransform: "uppercase",
                            backgroundColor: "#f0f0f0",
                            border: "1px solid #ccc",
                            padding: "4px 8px",
                            color: "#333",
                        }}
                    />
                </label>
                <button
                    type="submit"
                    style={{ marginLeft: "8px" }}
                    disabled={isLoading}
                >
                    {isLoading ? "Loading..." : "Search"}
                </button>
            </Form>

            {isLoading && (
                <p>Loading locations...</p>
            )}

            <ul style={{ listStyle: "none", padding: 0 }}>
                {locations.map((location: OpenAQLocation) => (
                    <li key={location.id}>
                        <Link to={`/dashboard/locations/${location.id}`} style={{ textDecoration: "none", color: "#007bff" }}>
                            {location.name}
                        </Link>
                    </li>
                ))}
            </ul>

            <div style={{ display: "flex", gap: "8px", marginTop: "16px" }}>
                {page > 1 && (
                    <Link
                        to={`?country=${country}&page=${page - 1}`}
                        style={{ textDecoration: "none", color: "#007bff" }}
                    >
                        Previous
                    </Link>
                )}
                <Link
                    to={`?country=${country}&page=${page + 1}`}
                    style={{ textDecoration: "none", color: "#007bff" }}
                >
                    Next
                </Link>

            </div>
        </section>
    )
}
