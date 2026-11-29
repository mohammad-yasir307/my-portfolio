// Run ONCE from the project root:   node scripts/trim-icons.mjs
// Copies only the icons that Skills.jsx really uses out of the huge
// @iconify-json/simple-icons package (3000+ icons) into a tiny json file.
import { readFileSync, writeFileSync } from "node:fs";

const skills = readFileSync("src/Sections/Skills.jsx", "utf8");
const names = [...new Set([...skills.matchAll(/simple-icons:([a-z0-9-]+)/g)].map((m) => m[1]))];

const full = JSON.parse(
  readFileSync("node_modules/@iconify-json/simple-icons/icons.json", "utf8")
);

const icons = {};
const aliases = {};

for (const name of names) {
  if (full.icons[name]) icons[name] = full.icons[name];
  else if (full.aliases?.[name]) {
    const parent = full.aliases[name].parent;
    icons[parent] = full.icons[parent];
    aliases[name] = full.aliases[name];
  } else console.warn("Icon not found:", name);
}

writeFileSync(
  "src/Data/simpleIconsTrimmed.json",
  JSON.stringify({ prefix: full.prefix, width: full.width, height: full.height, icons, aliases })
);

console.log(`Done: ${Object.keys(icons).length} icons saved.`);
