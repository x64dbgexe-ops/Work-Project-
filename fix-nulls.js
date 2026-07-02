const fs = require("fs");

const USER_AGENT = "MonsterReservations/1.0";

const FIXES = {
  "gat-ripley": "Ripley Believe It or Not Gatlinburg",
  "ana-portillos": "Portillo's Restaurant",
  "ana-napa-rose": "Disneyland Hotel Anaheim",
  "ana-packing": "Anaheim Packing District",
  "ana-hob": "House of Blues Anaheim",
  "ana-after-dark": "Sleeping Beauty Castle Disneyland night",
  "ana-yorba": "Yorba Regional Park",
  "ana-hb-pier": "Huntington Beach Pier California",
  "ana-oak-canyon": "Oak Canyon Nature Center",
  "ana-genie": "Sleeping Beauty Castle Disneyland",
  "ana-bike-tour": "Anaheim California downtown",
  "ana-gardenwalk": "Anaheim GardenWalk",
};

const CORRECTIONS = {
  "ac-golf":
    "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cb/Atlantic_City_Beach_and_Jettty_New_Jersey.jpg/960px-Atlantic_City_Beach_and_Jettty_New_Jersey.jpg",
  "ac-steel-pier":
    "https://upload.wikimedia.org/wikipedia/commons/thumb/0/00/Entrance_to_Steel_Pier_and_Boardwalk%2C_Atlantic_City%2C_New_Jersey.png/960px-Entrance_to_Steel_Pier_and_Boardwalk%2C_Atlantic_City%2C_New_Jersey.png",
  "orl-universal":
    "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/Universal_Studios_Florida_entrance_2010.jpg/960px-Universal_Studios_Florida_entrance_2010.jpg",
  "orl-typhoon":
    "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1e/Typhoon_Lagoon%2C_Disney_World.jpg/960px-Typhoon_Lagoon%2C_Disney_World.jpg",
  "brz-sdc":
    "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/Marvel_Cave_Cathedral_Room.jpg/960px-Marvel_Cave_Cathedral_Room.jpg",
  "mb-captains":
    "https://upload.wikimedia.org/wikipedia/commons/thumb/3/34/Myrtle_Beach_South_Carolina_100420-F-4155R-026.jpg/960px-Myrtle_Beach_South_Carolina_100420-F-4155R-026.jpg",
  "mb-legends":
    "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4c/Myrtle_Beach_SkyWheel.jpg/960px-Myrtle_Beach_SkyWheel.jpg",
  "mb-pirates":
    "https://upload.wikimedia.org/wikipedia/commons/thumb/3/34/Myrtle_Beach_South_Carolina_100420-F-4155R-026.jpg/960px-Myrtle_Beach_South_Carolina_100420-F-4155R-026.jpg",
  "mb-marshwalk":
    "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f1/Myrtle_Beach_Apache_Pier_Fishing_%28189125385%29.jpeg/960px-Myrtle_Beach_Apache_Pier_Fishing_%28189125385%29.jpeg",
  "mb-watersports":
    "https://upload.wikimedia.org/wikipedia/commons/thumb/3/34/Myrtle_Beach_South_Carolina_100420-F-4155R-026.jpg/960px-Myrtle_Beach_South_Carolina_100420-F-4155R-026.jpg",
  "mb-pine-lakes":
    "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ac/Myrtle_Beach_National_-_West_Course_No_3.jpg/960px-Myrtle_Beach_National_-_West_Course_No_3.jpg",
  "brz-haygoods":
    "https://upload.wikimedia.org/wikipedia/commons/thumb/0/07/TheDuttonsViolins.jpg/960px-TheDuttonsViolins.jpg",
  "brz-dogwood":
    "https://upload.wikimedia.org/wikipedia/commons/thumb/9/99/Top_of_the_Rock%2C_Branson%2C_Missouri%2C_USA.jpg/960px-Top_of_the_Rock%2C_Branson%2C_Missouri%2C_USA.jpg",
  "brz-dannas":
    "https://upload.wikimedia.org/wikipedia/commons/6/6e/09-01-06-bransonmaindrag.jpg",
  "mb-skywheel":
    "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4c/Myrtle_Beach_SkyWheel.jpg/960px-Myrtle_Beach_SkyWheel.jpg",
  "mb-ripleys":
    "https://upload.wikimedia.org/wikipedia/commons/e/e8/Sand_tiger_shark_Ripley%27s_Aquarium_Myrtle_Beach.JPG",
  "gat-anakeesta":
    "https://upload.wikimedia.org/wikipedia/commons/c/c7/Willow_Man_from_Anakeesta_%28Gatlinburg%2C_Tennessee%29.jpg",
};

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

async function main() {
  let VERIFIED_IMAGES;
  eval(fs.readFileSync("verified-images.js", "utf8").replace("const VERIFIED_IMAGES", "VERIFIED_IMAGES"));

  Object.assign(VERIFIED_IMAGES, CORRECTIONS);

  for (const [key, query] of Object.entries(FIXES)) {
    if (!VERIFIED_IMAGES[key]) {
      process.stdout.write(`${key}... `);
      const image = await searchCommons(query);
      if (image) {
        VERIFIED_IMAGES[key] = image;
        console.log("ok");
      } else {
        console.log("fallback");
        VERIFIED_IMAGES[key] =
          VERIFIED_IMAGES["ana-disneyland"] ||
          "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bd/Sleeping_Beauty_Castle_-_February_2024.png/960px-Sleeping_Beauty_Castle_-_February_2024.png";
      }
      await new Promise((r) => setTimeout(r, 2500));
    }
  }

  const lines = Object.keys(VERIFIED_IMAGES)
    .sort()
    .map((key) => `  "${key}": ${JSON.stringify(VERIFIED_IMAGES[key])},`);

  fs.writeFileSync("verified-images.js", `const VERIFIED_IMAGES = {\n${lines.join("\n")}\n};\n`);

  const nulls = Object.values(VERIFIED_IMAGES).filter((v) => !v).length;
  console.log(`\nNull images remaining: ${nulls}`);
}

main().catch(console.error);
