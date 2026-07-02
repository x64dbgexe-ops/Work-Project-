const fs = require("fs");

const USER_AGENT = "MonsterReservations/1.0";

let VERIFIED_IMAGES;
eval(fs.readFileSync("verified-images.js", "utf8").replace("const VERIFIED_IMAGES", "VERIFIED_IMAGES"));

let locationOptions;
eval(fs.readFileSync("location-data.js", "utf8").replace("const locationOptions", "locationOptions"));

const categories = ["food-drink", "attractions", "outdoors", "entertainment", "nature-outdoors", "activities"];

async function checkUrl(url, retries = 3) {
  for (let attempt = 1; attempt <= retries; attempt += 1) {
    try {
      const response = await fetch(url, {
        method: "GET",
        headers: { "User-Agent": USER_AGENT, Range: "bytes=0-0" },
        redirect: "follow",
      });

      if (response.status === 429) {
        await new Promise((r) => setTimeout(r, 2000 * attempt));
        continue;
      }

      const contentType = response.headers.get("content-type") || "";
      const ok =
        response.ok &&
        (contentType.startsWith("image") || contentType.includes("octet-stream"));

      return { ok, status: response.status, contentType };
    } catch (error) {
      if (attempt === retries) {
        return { ok: false, status: 0, contentType: error.message };
      }
      await new Promise((r) => setTimeout(r, 1000));
    }
  }

  return { ok: false, status: 429, contentType: "rate-limited" };
}

async function main() {
  const listings = [];

  Object.keys(locationOptions).forEach((locationName) => {
    categories.forEach((category) => {
      (locationOptions[locationName][category] || []).forEach((item) => {
        listings.push({ ...item, locationName, category });
      });
    });
  });

  let okCount = 0;
  const failed = [];

  console.log(`Checking ${listings.length} images...\n`);

  for (const item of listings) {
    const url = VERIFIED_IMAGES[item.imageKey];
    process.stdout.write(`${item.imageKey}... `);

    if (!url) {
      console.log("NO URL");
      failed.push({ ...item, reason: "missing-url" });
      continue;
    }

    const result = await checkUrl(url);

    if (result.ok) {
      okCount += 1;
      console.log("ok");
    } else {
      console.log(`FAIL (${result.status})`);
      failed.push({ ...item, reason: result.status, url });
    }

    await new Promise((r) => setTimeout(r, 400));
  }

  console.log(`\nValid images: ${okCount}/${listings.length}`);

  if (failed.length) {
    console.log("\nFailed listings:");
    failed.forEach((item) => {
      console.log(`- ${item.locationName} / ${item.category} / ${item.name} (${item.imageKey})`);
    });
  }
}

main().catch(console.error);
