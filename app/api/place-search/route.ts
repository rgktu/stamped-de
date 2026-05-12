type NominatimPlace = {
  display_name?: string;
  name?: string;
  type?: string;
  class?: string;
};

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q")?.trim() || "";

  if (query.length < 3) {
    return Response.json({ ok: true, results: [] });
  }

  try {
    const params = new URLSearchParams({
      q: query,
      format: "jsonv2",
      addressdetails: "1",
      limit: "6",
      extratags: "1",
      namedetails: "1",
    });

    const response = await fetch(`https://nominatim.openstreetmap.org/search?${params}`, {
      cache: "no-store",
      headers: {
        "Accept-Language": "de",
        "User-Agent": "StampedApp/1.0 (https://stampedapp.de)",
      },
    });

    if (!response.ok) {
      throw new Error(`Place search failed: ${response.status}`);
    }

    const data = (await response.json()) as NominatimPlace[];
    const seen = new Set<string>();
    const results = data
      .map((place) => {
        const displayName = clean(place.display_name);
        const firstPart = displayName.split(",")[0]?.trim() || "";
        const name = clean(place.name) || firstPart;

        return {
          name,
          address: displayName,
          displayName,
          category: clean(place.type || place.class || "Ort"),
        };
      })
      .filter((place) => {
        if (!place.displayName || seen.has(place.displayName)) {
          return false;
        }

        seen.add(place.displayName);
        return true;
      });

    return Response.json({ ok: true, results });
  } catch (error) {
    console.error("Place search error", error);
    return Response.json(
      { ok: false, error: "Die Geschäftssuche ist gerade nicht erreichbar." },
      { status: 500 },
    );
  }
}

function clean(value: unknown) {
  return typeof value === "string" ? value.trim().slice(0, 500) : "";
}
