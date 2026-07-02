const DESTINATION_AIRPORTS = {
  "Atlantic City, NJ": {
    code: "ACY",
    name: "Atlantic City International",
    lat: 39.4576,
    lng: -74.5772,
  },
  "Massanutten, VA": {
    code: "SHD",
    name: "Shenandoah Valley Regional",
    lat: 38.2638,
    lng: -78.8964,
  },
  "Orlando, FL": {
    code: "MCO",
    name: "Orlando International",
    lat: 28.4312,
    lng: -81.3081,
  },
  "Myrtle Beach, SC": {
    code: "MYR",
    name: "Myrtle Beach International",
    lat: 33.6797,
    lng: -78.9283,
  },
  "Branson, MO": {
    code: "BKG",
    name: "Branson Airport",
    lat: 36.532,
    lng: -93.2005,
  },
  "Gatlinburg, TN": {
    code: "TYS",
    name: "McGhee Tyson (Knoxville)",
    lat: 35.811,
    lng: -83.994,
  },
  "Las Vegas, NV": {
    code: "LAS",
    name: "Harry Reid International",
    lat: 36.084,
    lng: -115.1537,
  },
  "Anaheim, CA": {
    code: "SNA",
    name: "John Wayne (Orange County)",
    lat: 33.6757,
    lng: -117.8682,
  },
  "Napa Valley, CA": {
    code: "APC",
    name: "Napa County",
    lat: 38.2132,
    lng: -122.2806,
  },
  "Oceanside, CA": {
    code: "CLD",
    name: "McClellan-Palomar (Carlsbad)",
    lat: 33.1283,
    lng: -117.2803,
  },
};

const US_COMMERCIAL_AIRPORTS = [
  { code: "ATL", name: "Hartsfield-Jackson Atlanta International", lat: 33.6407, lng: -84.4277 },
  { code: "LAX", name: "Los Angeles International", lat: 34.0522, lng: -118.2437 },
  { code: "ORD", name: "O'Hare International", lat: 41.9742, lng: -87.9073 },
  { code: "DFW", name: "Dallas/Fort Worth International", lat: 32.8998, lng: -97.0403 },
  { code: "DEN", name: "Denver International", lat: 39.8561, lng: -104.6737 },
  { code: "JFK", name: "John F. Kennedy International", lat: 40.6413, lng: -73.7781 },
  { code: "SFO", name: "San Francisco International", lat: 37.6213, lng: -122.379 },
  { code: "SEA", name: "Seattle-Tacoma International", lat: 47.4502, lng: -122.3088 },
  { code: "LAS", name: "Harry Reid International", lat: 36.084, lng: -115.1537 },
  { code: "MCO", name: "Orlando International", lat: 28.4312, lng: -81.3081 },
  { code: "EWR", name: "Newark Liberty International", lat: 40.6895, lng: -74.1745 },
  { code: "CLT", name: "Charlotte Douglas International", lat: 35.214, lng: -80.9431 },
  { code: "PHX", name: "Phoenix Sky Harbor International", lat: 33.4373, lng: -112.0078 },
  { code: "IAH", name: "George Bush Intercontinental", lat: 29.9902, lng: -95.3368 },
  { code: "MIA", name: "Miami International", lat: 25.7959, lng: -80.287 },
  { code: "BOS", name: "Boston Logan International", lat: 42.3656, lng: -71.0096 },
  { code: "MSP", name: "Minneapolis-St. Paul International", lat: 44.8848, lng: -93.2223 },
  { code: "FLL", name: "Fort Lauderdale-Hollywood International", lat: 26.0742, lng: -80.1506 },
  { code: "DTW", name: "Detroit Metropolitan", lat: 42.2162, lng: -83.3554 },
  { code: "PHL", name: "Philadelphia International", lat: 39.8744, lng: -75.2424 },
  { code: "LGA", name: "LaGuardia", lat: 40.7769, lng: -73.874 },
  { code: "BWI", name: "Baltimore/Washington International", lat: 39.1774, lng: -76.6684 },
  { code: "SLC", name: "Salt Lake City International", lat: 40.7899, lng: -111.9791 },
  { code: "DCA", name: "Ronald Reagan Washington National", lat: 38.8512, lng: -77.0402 },
  { code: "IAD", name: "Washington Dulles International", lat: 38.9531, lng: -77.4565 },
  { code: "SAN", name: "San Diego International", lat: 32.7338, lng: -117.1933 },
  { code: "TPA", name: "Tampa International", lat: 27.9755, lng: -82.5332 },
  { code: "PDX", name: "Portland International", lat: 45.5898, lng: -122.5951 },
  { code: "STL", name: "St. Louis Lambert International", lat: 38.7487, lng: -90.37 },
  { code: "HNL", name: "Daniel K. Inouye International", lat: 21.3187, lng: -157.9225 },
  { code: "AUS", name: "Austin-Bergstrom International", lat: 30.1975, lng: -97.6664 },
  { code: "BNA", name: "Nashville International", lat: 36.1263, lng: -86.6774 },
  { code: "OAK", name: "Oakland International", lat: 37.7126, lng: -122.2197 },
  { code: "SJC", name: "San Jose International", lat: 37.3639, lng: -121.9289 },
  { code: "RDU", name: "Raleigh-Durham International", lat: 35.8801, lng: -78.788 },
  { code: "MSY", name: "Louis Armstrong New Orleans International", lat: 29.9934, lng: -90.258 },
  { code: "MCI", name: "Kansas City International", lat: 39.2976, lng: -94.7139 },
  { code: "CLE", name: "Cleveland Hopkins International", lat: 41.4117, lng: -81.8498 },
  { code: "SMF", name: "Sacramento International", lat: 38.6954, lng: -121.5908 },
  { code: "IND", name: "Indianapolis International", lat: 39.7173, lng: -86.2944 },
  { code: "PIT", name: "Pittsburgh International", lat: 40.4915, lng: -80.2329 },
  { code: "CVG", name: "Cincinnati/Northern Kentucky International", lat: 39.0488, lng: -84.6678 },
  { code: "CMH", name: "John Glenn Columbus International", lat: 39.998, lng: -82.8919 },
  { code: "SAT", name: "San Antonio International", lat: 29.5337, lng: -98.4698 },
  { code: "RSW", name: "Southwest Florida International", lat: 26.5362, lng: -81.7552 },
  { code: "JAX", name: "Jacksonville International", lat: 30.4941, lng: -81.6879 },
  { code: "HOU", name: "William P. Hobby", lat: 29.6454, lng: -95.2789 },
  { code: "OMA", name: "Eppley Airfield", lat: 41.3032, lng: -95.8941 },
  { code: "MEM", name: "Memphis International", lat: 35.0424, lng: -89.9767 },
  { code: "MKE", name: "Milwaukee Mitchell International", lat: 42.9472, lng: -87.8966 },
  { code: "PBI", name: "Palm Beach International", lat: 26.6832, lng: -80.0956 },
  { code: "ABQ", name: "Albuquerque International Sunport", lat: 35.0402, lng: -106.6092 },
  { code: "BUF", name: "Buffalo Niagara International", lat: 42.9405, lng: -78.7322 },
  { code: "RIC", name: "Richmond International", lat: 37.5052, lng: -77.3197 },
  { code: "CHS", name: "Charleston International", lat: 32.8986, lng: -80.0405 },
  { code: "SDF", name: "Louisville Muhammad Ali International", lat: 38.1744, lng: -85.736 },
  { code: "OKC", name: "Will Rogers World", lat: 35.3931, lng: -97.6007 },
  { code: "TUL", name: "Tulsa International", lat: 36.1984, lng: -95.8881 },
  { code: "BOI", name: "Boise Airport", lat: 43.5644, lng: -116.2228 },
  { code: "GEG", name: "Spokane International", lat: 47.6199, lng: -117.5338 },
  { code: "TUS", name: "Tucson International", lat: 32.1161, lng: -110.941 },
  { code: "ELP", name: "El Paso International", lat: 31.8073, lng: -106.3776 },
  { code: "PVD", name: "T.F. Green", lat: 41.724, lng: -71.4282 },
  { code: "BDL", name: "Bradley International", lat: 41.9389, lng: -72.6832 },
  { code: "ALB", name: "Albany International", lat: 42.7483, lng: -73.8017 },
  { code: "SYR", name: "Syracuse Hancock International", lat: 43.1112, lng: -76.1063 },
  { code: "ROC", name: "Greater Rochester International", lat: 43.1189, lng: -77.6724 },
  { code: "GRR", name: "Gerald R. Ford International", lat: 42.8808, lng: -85.5228 },
  { code: "DSM", name: "Des Moines International", lat: 41.534, lng: -93.6631 },
  { code: "LIT", name: "Bill and Hillary Clinton National", lat: 34.7294, lng: -92.2243 },
  { code: "XNA", name: "Northwest Arkansas National", lat: 36.2819, lng: -94.3068 },
  { code: "GSP", name: "Greenville-Spartanburg International", lat: 34.8957, lng: -82.2189 },
  { code: "MYR", name: "Myrtle Beach International", lat: 33.6797, lng: -78.9283 },
  { code: "ACY", name: "Atlantic City International", lat: 39.4576, lng: -74.5772 },
  { code: "SHD", name: "Shenandoah Valley Regional", lat: 38.2638, lng: -78.8964 },
  { code: "CHO", name: "Charlottesville-Albemarle", lat: 38.1386, lng: -78.4529 },
  { code: "BKG", name: "Branson Airport", lat: 36.532, lng: -93.2005 },
  { code: "SGF", name: "Springfield-Branson National", lat: 37.2457, lng: -93.3886 },
  { code: "TYS", name: "McGhee Tyson", lat: 35.811, lng: -83.994 },
  { code: "SNA", name: "John Wayne", lat: 33.6757, lng: -117.8682 },
  { code: "ONT", name: "Ontario International", lat: 34.056, lng: -117.6012 },
  { code: "BUR", name: "Hollywood Burbank", lat: 34.2007, lng: -118.3585 },
  { code: "CLD", name: "McClellan-Palomar", lat: 33.1283, lng: -117.2803 },
  { code: "APC", name: "Napa County", lat: 38.2132, lng: -122.2806 },
  { code: "STS", name: "Charles M. Schulz Sonoma County", lat: 38.5089, lng: -122.8128 },
  { code: "RNO", name: "Reno-Tahoe International", lat: 39.4991, lng: -119.7681 },
  { code: "ANC", name: "Ted Stevens Anchorage International", lat: 61.1743, lng: -149.9962 },
];

function airportDistanceMiles(lat1, lng1, lat2, lng2) {
  const earthRadiusMiles = 3959;
  const toRadians = (value) => (value * Math.PI) / 180;
  const dLat = toRadians(lat2 - lat1);
  const dLng = toRadians(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRadians(lat1)) * Math.cos(toRadians(lat2)) * Math.sin(dLng / 2) ** 2;

  return earthRadiusMiles * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function getDestinationAirport(locationName) {
  return DESTINATION_AIRPORTS[locationName] || null;
}

function findNearestAirport(lat, lng) {
  let nearest = null;
  let nearestDistance = Infinity;

  US_COMMERCIAL_AIRPORTS.forEach((airport) => {
    const distance = airportDistanceMiles(lat, lng, airport.lat, airport.lng);
    if (distance < nearestDistance) {
      nearestDistance = distance;
      nearest = airport;
    }
  });

  return nearest;
}

function formatAirportNote(airport) {
  if (!airport) {
    return "";
  }

  return `${airport.code} · ${airport.name}`;
}
