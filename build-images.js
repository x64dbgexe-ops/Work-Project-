const fs = require("fs");

const USER_AGENT = "MonsterReservations/1.0 (local development; contact@example.com)";
const sources = require("./place-image-sources.js").PLACE_IMAGE_SOURCES;

function commonsUrl(file) {
  return `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file)}?width=640`;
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
  url.searchParams.set("iiurlwidth", "640");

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
  api.searchParams.set("pithumbsize", "640");

  const response = await fetch(api, { headers: { "User-Agent": USER_AGENT } });
  if (!response.ok) return null;
  const data = await response.json();
  const page = Object.values(data.query?.pages || {})[0];
  return page?.thumbnail?.source || null;
}

async function resolveSource(key, source) {
  if (source.commons) {
    return commonsUrl(source.commons);
  }

  if (source.wikipedia) {
    const image = await getWikipediaImage(source.wikipedia);
    if (image) return image;
  }

  if (source.search) {
    const image = await searchCommons(source.search);
    if (image) return image;

    const wikiImage = await getWikipediaImage(source.search);
    if (wikiImage) return wikiImage;
  }

  return null;
}

async function resolveWithFallback(key, source) {
  let image = await resolveSource(key, source);
  if (image) return image;

  const parts = key.split("-");
  const region = parts[0];
  const regionFallbacks = {
    ac: "Atlantic City New Jersey",
    mass: "Massanutten Virginia",
    orl: "Orlando Florida",
    mb: "Myrtle Beach South Carolina",
    brz: "Branson Missouri",
    gat: "Gatlinburg Tennessee",
    lv: "Las Vegas Nevada",
    ana: "Anaheim California",
    napa: "Napa Valley California",
    ocean: "Oceanside California",
  };

  if (regionFallbacks[region]) {
    image = await searchCommons(regionFallbacks[region]);
    if (image) return image;
    image = await getWikipediaImage(regionFallbacks[region]);
  }

  return image;
}

async function main() {
  const keys = Object.keys(sources);
  const verified = {};

  for (let pass = 1; pass <= 4; pass += 1) {
    const pending = keys.filter((key) => !verified[key]);
    console.log(`\nPass ${pass}: ${pending.length} remaining`);

    for (const key of pending) {
      process.stdout.write(`${key}... `);
      const image = await resolveWithFallback(key, sources[key]);
      verified[key] = image || verified[key] || null;

      if (verified[key]) {
        console.log("ok");
      } else {
        console.log("MISSING");
      }

      await new Promise((r) => setTimeout(r, 1200));
    }
  }

  const found = keys.filter((key) => verified[key]).length;
  const lines = keys.map((key) => `  "${key}": ${verified[key] ? JSON.stringify(verified[key]) : "null"},`);
  const output = `const VERIFIED_IMAGES = {\n${lines.join("\n")}\n};\n`;
  fs.writeFileSync("verified-images.js", output);
  console.log(`\nDone: ${found}/${keys.length}`);
}

main().catch(console.error);
