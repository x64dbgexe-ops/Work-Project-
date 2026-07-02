/**
 * Verify and refresh images for ONE location (all 5 categories).
 * Usage: node verify-location.js "Atlantic City, NJ"
 */
const fs = require("fs");

const USER_AGENT = "MonsterReservations/1.0 (location image verify)";
const LOCATION_ARG = process.argv[2];
const CATEGORIES = ["food-drink", "attractions", "outdoors", "entertainment", "nature-outdoors", "activities"];

const LOCATIONS = [
  "Atlantic City, NJ",
  "Massanutten, VA",
  "Orlando, FL",
  "Myrtle Beach, SC",
  "Branson, MO",
  "Gatlinburg, TN",
  "Las Vegas, NV",
  "Anaheim, CA",
  "Napa Valley, CA",
  "Oceanside, CA",
];

let VERIFIED_IMAGES;
eval(fs.readFileSync("verified-images.js", "utf8").replace("const VERIFIED_IMAGES", "VERIFIED_IMAGES"));

let locationOptions;
eval(fs.readFileSync("location-data.js", "utf8").replace("const locationOptions", "locationOptions"));

const { PLACE_IMAGE_SOURCES } = require("./place-image-sources.js");

function commonsUrl(file) {
  return `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file)}?width=960`;
}

async function searchCommons(query) {
  const url = new URL("https://commons.wikimedia.org/w/api.php");
  url.searchParams.set("action", "query");
  url.searchParams.set("format", "json");
  url.searchParams.set("generator", "search");
  url.searchParams.set("gsrsearch", `filetype:bitmap ${query}`);
  url.searchParams.set("gsrnamespace", "6");
  url.searchParams.set("gsrlimit", "5");
  url.searchParams.set("prop", "imageinfo");
  url.searchParams.set("iiprop", "url");
  url.searchParams.set("iiurlwidth", "960");

  const response = await fetch(url, { headers: { "User-Agent": USER_AGENT } });
  if (!response.ok) return null;

  const data = await response.json();
  const pages = data.query?.pages;
  if (!pages) return null;

  for (const page of Object.values(pages)) {
    const image = page?.imageinfo?.[0]?.thumburl || page?.imageinfo?.[0]?.url;
    if (image) return image;
  }

  return null;
}

async function getWikipediaImage(title) {
  const summary = await fetch(
    `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title)}`,
    { headers: { "User-Agent": USER_AGENT } }
  );

  if (summary.ok) {
    const data = await summary.json();
    const image = data.thumbnail?.source || data.originalimage?.source;
    if (image) return image;
  }

  const api = new URL("https://en.wikipedia.org/w/api.php");
  api.searchParams.set("action", "query");
  api.searchParams.set("format", "json");
  api.searchParams.set("titles", title);
  api.searchParams.set("prop", "pageimages");
  api.searchParams.set("pithumbsize", "960");

  const response = await fetch(api, { headers: { "User-Agent": USER_AGENT } });
  if (!response.ok) return null;

  const data = await response.json();
  const page = Object.values(data.query?.pages || {})[0];
  return page?.thumbnail?.source || null;
}

async function resolveFromSource(source, item, locationName) {
  if (source?.commons) {
    return commonsUrl(source.commons);
  }

  if (source?.wikipedia) {
    const image = await getWikipediaImage(source.wikipedia);
    if (image) return image;
  }

  const city = locationName.split(",")[0].trim();
  const queries = [
    source?.search,
    `${item.name} ${city}`,
    `${item.name} ${locationName}`,
    item.name,
  ].filter(Boolean);

  for (const query of queries) {
    const image = await searchCommons(query);
    if (image) return image;

    const wikiImage = await getWikipediaImage(query);
    if (wikiImage) return wikiImage;

    await new Promise((r) => setTimeout(r, 600));
  }

  return null;
}

async function checkImage(url, retries = 3) {
  for (let attempt = 0; attempt < retries; attempt += 1) {
    try {
      const response = await fetch(url, {
        method: "HEAD",
        headers: { "User-Agent": USER_AGENT },
        redirect: "follow",
      });

      if (response.status === 429) {
        await new Promise((r) => setTimeout(r, 3000 * (attempt + 1)));
        continue;
      }

      const contentType = response.headers.get("content-type") || "";
      const isImage =
        contentType.startsWith("image") || contentType.includes("octet-stream");

      if (response.ok && isImage) return true;
      if (response.status === 405) {
        const getResponse = await fetch(url, {
          method: "GET",
          headers: { "User-Agent": USER_AGENT, Range: "bytes=0-512" },
          redirect: "follow",
        });
        const getType = getResponse.headers.get("content-type") || "";
        return (
          getResponse.ok &&
          (getType.startsWith("image") || getType.includes("octet-stream"))
        );
      }

      return false;
    } catch {
      await new Promise((r) => setTimeout(r, 1500));
    }
  }

  return null;
}

function saveVerifiedImages() {
  const lines = Object.keys(VERIFIED_IMAGES)
    .sort()
    .map((key) => `  "${key}": ${JSON.stringify(VERIFIED_IMAGES[key])},`);

  fs.writeFileSync("verified-images.js", `const VERIFIED_IMAGES = {\n${lines.join("\n")}\n};\n`);
}

async function verifyLocation(locationName) {
  const items = [];

  CATEGORIES.forEach((category) => {
    (locationOptions[locationName][category] || []).forEach((item) => {
      items.push({ ...item, category });
    });
  });

  console.log(`\n=== ${locationName} (${items.length} listings) ===\n`);

  let updated = 0;

  for (const item of items) {
    const label = `[${item.category}] ${item.name}`;
    process.stdout.write(`${label}... `);

    let url = VERIFIED_IMAGES[item.imageKey];
    let valid = url ? await checkImage(url) : false;

    if (valid === null) {
      console.log("ok (rate limited)");
    } else if (!valid) {
      const source = PLACE_IMAGE_SOURCES[item.imageKey];
      const replacement = await resolveFromSource(source, item, locationName);
      const replacementValid = replacement ? await checkImage(replacement) : false;

      if (replacement && replacementValid !== false) {
        url = replacement;
        VERIFIED_IMAGES[item.imageKey] = url;
        updated += 1;
        console.log("updated");
      } else if (url) {
        console.log("kept (could not improve)");
      } else {
        console.log("FAILED");
      }
    } else {
      console.log("ok");
    }

    await new Promise((r) => setTimeout(r, 2500));
  }

  saveVerifiedImages();
  console.log(`\nDone: ${locationName} — ${updated} image(s) updated.\n`);
}

async function main() {
  if (!LOCATION_ARG) {
    console.log("Locations:");
    LOCATIONS.forEach((name, index) => console.log(`  ${index + 1}. ${name}`));
    console.log('\nUsage: node verify-location.js "Atlantic City, NJ"');
    process.exit(0);
  }

  const index = Number(LOCATION_ARG);
  const locationName = Number.isInteger(index) && LOCATIONS[index - 1]
    ? LOCATIONS[index - 1]
    : LOCATION_ARG;

  if (!locationOptions[locationName]) {
    console.error(`Unknown location: ${locationName}`);
    process.exit(1);
  }

  await verifyLocation(locationName);
}

main().catch(console.error);
