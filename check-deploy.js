const fs = require("fs");
const path = require("path");

const root = __dirname;
const html = fs.readFileSync(path.join(root, "dashboard.html"), "utf8");
const indexHtml = fs.readFileSync(path.join(root, "index.html"), "utf8");
const dash = fs.readFileSync(path.join(root, "dashboard.js"), "utf8");

function localRefs(content) {
  const scripts = [...content.matchAll(/src="([^"]+)"/g)].map((m) => m[1]);
  const links = [...content.matchAll(/href="([^"#]+)"/g)].map((m) => m[1]);
  return [...scripts, ...links].filter((ref) => !/^https?:\/\//i.test(ref));
}

const banners = [...dash.matchAll(/banner: "([^"]+)"/g)]
  .map((m) => m[1])
  .filter((ref) => !/^https?:\/\//i.test(ref));

const files = [
  ...new Set([
    ...localRefs(html),
    ...localRefs(indexHtml),
    ...banners,
    "favicon.png",
    "Monster Reservations Logo.png",
  ]),
];

const missing = files.filter((file) => !fs.existsSync(path.join(root, file)));

if (missing.length) {
  console.error("Missing files:\n" + missing.map((f) => `  - ${f}`).join("\n"));
  process.exit(1);
}

console.log(`OK — ${files.length} local assets verified.`);
