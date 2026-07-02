const fs = require("fs");

const USER_AGENT = "MonsterReservations/1.0 (image verification)";

let VERIFIED_IMAGES;
eval(fs.readFileSync("verified-images.js", "utf8").replace("const VERIFIED_IMAGES", "VERIFIED_IMAGES"));

let locationOptions;
eval(fs.readFileSync("location-data.js", "utf8").replace("const locationOptions", "locationOptions"));

const categories = ["food-drink", "attractions", "outdoors", "entertainment", "nature-outdoors", "activities"];

async function checkUrl(url) {
  try {
    const response = await fetch(url, {
      method: "GET",
      headers: { "User-Agent": USER_AGENT },
      redirect: "follow",
    });

    const contentType = response.headers.get("content-type") || "";
    const ok = response.ok && contentType.startsWith("image");

    return { ok, status: response.status, contentType };
  } catch (error) {
    return { ok: false, status: 0, contentType: error.message };
  }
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

async function searchWikipedia(title) {
  const response = await fetch(
    `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title)}`,
    { headers: { "User-Agent": USER_AGENT } }
  );
  if (!response.ok) return null;

  const data = await response.json();
  return data.thumbnail?.source || data.originalimage?.source || null;
}

async function findReplacement(name, locationName) {
  const city = locationName.split(",")[0].trim();
  const queries = [`${name} ${city}`, `${name} ${locationName}`, name, city];

  for (const query of queries) {
    const image = await searchCommons(query);
    if (image) {
      const check = await checkUrl(image);
      if (check.ok) return image;
    }
    await new Promise((r) => setTimeout(r, 400));
  }

  for (const query of queries) {
    const image = await searchWikipedia(query);
    if (image) {
      const check = await checkUrl(image);
      if (check.ok) return image;
    }
    await new Promise((r) => setTimeout(r, 400));
  }

  return null;
}

function getAllListings() {
  const listings = [];

  Object.keys(locationOptions).forEach((locationName) => {
    categories.forEach((category) => {
      (locationOptions[locationName][category] || []).forEach((item) => {
        listings.push({ ...item, locationName, category });
      });
    });
  });

  return listings;
}

async function main() {
  const listings = getAllListings();
  const fixes = {};
  const broken = [];
  const suspicious = [];

  console.log(`Verifying ${listings.length} images...\n`);

  for (const item of listings) {
    const url = VERIFIED_IMAGES[item.imageKey];
    process.stdout.write(`${item.imageKey} (${item.name})... `);

    if (!url) {
      console.log("NO URL");
      broken.push(item);
      continue;
    }

    const result = await checkUrl(url);

    if (!result.ok) {
      console.log(`BROKEN (${result.status})`);
      broken.push(item);
      continue;
    }

    if (
      url.includes("Primary_Logo.png") ||
      url.includes("lossy-page1-960px-thumbnail.tiff") ||
      url.includes("Ozark_Wildcat.jpg") && item.imageKey === "brz-dogwood" ||
      url.includes("09-01-06-bransonmaindrag.jpg") && item.imageKey === "brz-billygails" ||
      url.includes("Top_of_the_Rock") && item.imageKey === "brz-dannas" ||
      url.includes("TheDuttonsViolins") && item.imageKey === "brz-haygoods" ||
      url.includes("Joel_robuchon_at_the_mansion") && item.imageKey === "lv-robuchon"
    ) {
      console.log("SUSPICIOUS");
      suspicious.push(item);
    } else {
      console.log("ok");
    }

    await new Promise((r) => setTimeout(r, 150));
  }

  const needsFix = [...broken, ...suspicious];
  console.log(`\nBroken: ${broken.length}, Suspicious: ${suspicious.length}`);

  if (needsFix.length > 0) {
    console.log("\nFinding replacements...\n");

    for (const item of needsFix) {
      process.stdout.write(`Fixing ${item.imageKey}... `);
      const replacement = await findReplacement(item.name, item.locationName);

      if (replacement) {
        fixes[item.imageKey] = replacement;
        console.log("fixed");
      } else {
        console.log("still missing");
      }

      await new Promise((r) => setTimeout(r, 1200));
    }
  }

  const updated = { ...VERIFIED_IMAGES, ...fixes };
  const lines = Object.keys(updated)
    .sort()
    .map((key) => `  "${key}": ${JSON.stringify(updated[key])},`);

  fs.writeFileSync("verified-images.js", `const VERIFIED_IMAGES = {\n${lines.join("\n")}\n};\n`);

  const finalBroken = Object.entries(updated).filter(([, url]) => !url).length;
  console.log(`\nUpdated verified-images.js. Fixes applied: ${Object.keys(fixes).length}`);
  console.log(`Remaining without URL: ${finalBroken}`);
}

main().catch(console.error);
