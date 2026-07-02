function flightMiles(lat1, lng1, lat2, lng2) {
  const earthRadiusMiles = 3959;
  const toRadians = (value) => (value * Math.PI) / 180;
  const dLat = toRadians(lat2 - lat1);
  const dLng = toRadians(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRadians(lat1)) * Math.cos(toRadians(lat2)) * Math.sin(dLng / 2) ** 2;

  return Math.round(earthRadiusMiles * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
}

function normalizeZipCode(value) {
  return value.replace(/\D/g, "").slice(0, 5);
}

function formatZipResult(result, zip) {
  const address = result.address || {};
  const city =
    address.city ||
    address.town ||
    address.village ||
    address.hamlet ||
    address.municipality ||
    address.county;

  const stateName = address.state;
  if (!stateName) {
    return null;
  }

  const stateEntry = US_STATES.find((entry) => entry.name === stateName);
  const cityLabel = city || "Area";

  return {
    lat: Number(result.lat),
    lng: Number(result.lon),
    zip,
    city: cityLabel,
    stateName,
    stateAbbr: stateEntry?.abbr || stateName,
    label: `${zip} · ${cityLabel}, ${stateEntry?.abbr || stateName}`,
  };
}

async function lookupGuestZip(zipInput) {
  const zip = normalizeZipCode(zipInput);

  if (zip.length !== 5) {
    return [];
  }

  const url = new URL("https://nominatim.openstreetmap.org/search");
  url.searchParams.set("format", "json");
  url.searchParams.set("postalcode", zip);
  url.searchParams.set("countrycodes", "us");
  url.searchParams.set("addressdetails", "1");
  url.searchParams.set("limit", "6");

  const response = await fetch(url, {
    headers: { Accept: "application/json" },
  });

  if (!response.ok) {
    return [];
  }

  const results = await response.json();
  const seen = new Set();
  const places = [];

  results.forEach((result) => {
    const place = formatZipResult(result, zip);
    if (!place) {
      return;
    }

    const key = place.label.toLowerCase();
    if (seen.has(key)) {
      return;
    }

    seen.add(key);
    places.push(place);
  });

  return places;
}

function formatTravelTime(totalMinutes) {
  if (totalMinutes == null || Number.isNaN(totalMinutes)) {
    return null;
  }

  const minutes = Math.max(1, Math.round(totalMinutes));
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;

  if (hours === 0) {
    return `${remainingMinutes} min`;
  }

  if (remainingMinutes === 0) {
    return `${hours} hr`;
  }

  return `${hours} hr ${remainingMinutes} min`;
}

function flightMinutes(lat1, lng1, lat2, lng2) {
  const miles = flightMiles(lat1, lng1, lat2, lng2);
  const airMinutes = (miles / 500) * 60;
  const groundMinutes = 45;

  return Math.round(airMinutes + groundMinutes);
}

function getRoutingConfig() {
  return window.ROUTING_CONFIG || {};
}

function decodePolyline(encoded, precision = 5) {
  const coordinates = [];
  let index = 0;
  let lat = 0;
  let lng = 0;
  const factor = 10 ** precision;

  while (index < encoded.length) {
    let shift = 0;
    let result = 0;
    let byte;

    do {
      byte = encoded.charCodeAt(index++) - 63;
      result |= (byte & 0x1f) << shift;
      shift += 5;
    } while (byte >= 0x20);

    const deltaLat = result & 1 ? ~(result >> 1) : result >> 1;
    lat += deltaLat;

    shift = 0;
    result = 0;

    do {
      byte = encoded.charCodeAt(index++) - 63;
      result |= (byte & 0x1f) << shift;
      shift += 5;
    } while (byte >= 0x20);

    const deltaLng = result & 1 ? ~(result >> 1) : result >> 1;
    lng += deltaLng;

    coordinates.push([lng / factor, lat / factor]);
  }

  return coordinates;
}

function parseGoogleDurationSeconds(duration) {
  if (typeof duration === "string" && duration.endsWith("s")) {
    return Number(duration.slice(0, -1));
  }

  return Number(duration);
}

function calibrateDrivingMinutes(durationSeconds, distanceMeters) {
  const distanceMiles = distanceMeters / 1609.34;
  const routerMinutes = durationSeconds / 60;

  if (distanceMiles < 150) {
    return Math.round(routerMinutes);
  }

  const routerAverageMph = distanceMiles / (routerMinutes / 60);
  if (routerAverageMph >= 62) {
    return Math.round(routerMinutes);
  }

  const targetMph = distanceMiles > 300 ? 66 : 64;
  const calibratedMinutes = (distanceMiles / targetMph) * 60;

  return Math.round(Math.min(routerMinutes, calibratedMinutes));
}

async function fetchGoogleDrivingRoute(guestLat, guestLng, destLat, destLng, apiKey) {
  const response = await fetch("https://routes.googleapis.com/directions/v2:computeRoutes", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Goog-Api-Key": apiKey,
      "X-Goog-FieldMask": "routes.duration,routes.distanceMeters,routes.polyline.encodedPolyline",
    },
    body: JSON.stringify({
      origin: {
        location: { latLng: { latitude: guestLat, longitude: guestLng } },
      },
      destination: {
        location: { latLng: { latitude: destLat, longitude: destLng } },
      },
      travelMode: "DRIVE",
      routingPreference: "TRAFFIC_AWARE",
      computeAlternativeRoutes: false,
    }),
  });

  if (!response.ok) {
    return null;
  }

  const data = await response.json();
  const route = data.routes?.[0];
  if (!route) {
    return null;
  }

  const durationSeconds = parseGoogleDurationSeconds(route.duration);
  const coordinates = decodePolyline(route.polyline.encodedPolyline, 5);

  return {
    durationMinutes: Math.round(durationSeconds / 60),
    geometry: { type: "LineString", coordinates },
    distanceMeters: route.distanceMeters,
  };
}

async function fetchValhallaDrivingRoute(guestLng, guestLat, destLng, destLat) {
  const response = await fetch("https://valhalla1.openstreetmap.de/route", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      locations: [
        { lat: guestLat, lon: guestLng },
        { lat: destLat, lon: destLng },
      ],
      costing: "auto",
      directions_options: { units: "miles" },
    }),
  });

  if (!response.ok) {
    return null;
  }

  const data = await response.json();
  const summary = data.trip?.summary;
  const shape = data.trip?.legs?.[0]?.shape;
  if (!summary || !shape) {
    return null;
  }

  const distanceMeters = summary.length * 1609.34;
  const durationSeconds = summary.time;

  return {
    durationMinutes: calibrateDrivingMinutes(durationSeconds, distanceMeters),
    geometry: {
      type: "LineString",
      coordinates: decodePolyline(shape, 6),
    },
    distanceMeters,
  };
}

async function fetchFastestDrivingRoute(guestLng, guestLat, destLng, destLat) {
  const { googleApiKey } = getRoutingConfig();

  if (googleApiKey) {
    const googleRoute = await fetchGoogleDrivingRoute(
      guestLat,
      guestLng,
      destLat,
      destLng,
      googleApiKey
    );
    if (googleRoute) {
      return googleRoute;
    }
  }

  return fetchValhallaDrivingRoute(guestLng, guestLat, destLng, destLat);
}

async function fetchAllFastestDrivingRoutes(guest, destinations) {
  return Promise.all(
    destinations.map((destination) =>
      fetchFastestDrivingRoute(guest.lng, guest.lat, destination.lng, destination.lat)
    )
  );
}

async function buildGuestDistanceMap(guest, destinations) {
  const drivingRoutes = await fetchAllFastestDrivingRoutes(guest, destinations);
  const distanceMap = {};
  const routeMap = {};

  destinations.forEach((destination, index) => {
    const route = drivingRoutes[index];
    const destinationAirport = getDestinationAirport(destination.name);
    const originAirport = findNearestAirport(guest.lat, guest.lng);

    const flyMinutes =
      destinationAirport && originAirport
        ? flightMinutes(
            originAirport.lat,
            originAirport.lng,
            destinationAirport.lat,
            destinationAirport.lng
          )
        : flightMinutes(guest.lat, guest.lng, destination.lat, destination.lng);

    distanceMap[destination.name] = {
      fly: flyMinutes,
      drive: route?.durationMinutes ?? null,
      airport: destinationAirport,
      originAirport,
    };

    if (route?.geometry) {
      routeMap[destination.name] = route.geometry;
    }
  });

  return { distances: distanceMap, routes: routeMap };
}
