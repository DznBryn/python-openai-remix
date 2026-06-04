import type { FetchLocationLatestResponse, FetchLocationsResponse } from "./openaq.types";

const OPENAQ_BASE_URL = "https://api.openaq.org/v3";
const apiKey = import.meta.env.VITE_OPENAQ_API_KEY;

function checkApiKey() {
  if (!apiKey) {
    throw new Response("Missing OpenAQ API key", { status: 500 });
  }
}

function handleApiError(response: Response, message: string) {
  if (!response.ok) {
    throw new Response(`${message}`, {
      status: response.status,
    });
  }
}

export async function fetchLocations({
  country = "US",
  limit = 10,
  page = 1,
}: {
  country?: string;
  limit?: number;
  page?: number;
}): Promise<FetchLocationsResponse> {
  checkApiKey();

  const url = new URL(`${OPENAQ_BASE_URL}/locations`);

  url.searchParams.set("country", country);
  url.searchParams.set("limit", String(limit));
  url.searchParams.set("page", String(page));

  const response = await fetch(url.toString(), {
    headers: {
      "X-API-Key": apiKey,
    },
  });
  //   console.log("OpenAQ API response status:", response);

  handleApiError(
    response,
    `Failed to fetch OpenAQ locations: ${response.status}`,
  );

  return (await response.json()) as Promise<FetchLocationsResponse>;
}

export async function fetchLocationLatest(locationId: string): Promise<FetchLocationLatestResponse> {
  checkApiKey();

  const url = new URL(`${OPENAQ_BASE_URL}/locations/${locationId}/latest`);

  const response = await fetch(String(url), {
    headers: {
      "X-API-Key": apiKey,
    },
  });

  handleApiError(
    response,
    `Failed to fetch OpenAQ location latest: ${response.status}`,
  );

  return (await response.json()) as Promise<FetchLocationLatestResponse>;
}
