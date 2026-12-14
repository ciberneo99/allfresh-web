// Runs before every build. A bad article stops the deploy instead of going live.
import { existsSync, readFileSync } from "node:fs";

const load = (f) => JSON.parse(readFileSync(new URL(`../src/content/${f}`, import.meta.url), "utf8"));
const migrated = load("blog-posts.json");
const added = load("blog-new.json");

const tags = /^<\/?(p|h2|h3|ul|ol|li|strong|em|br)>$|^<a href="\/(?!\/)[a-z0-9\-/.]*">$|^<\/a>$/;
const banned = [
  [/\$\s?\d/, "a price"],
  [/\b(we are|we're|our team is|all fresh( cleaning services)? is) (fully )?(insured|bonded|licensed|certified)/i, "an unverified insurance/licence claim"],
  [/\b\d+\+? (years|customers|clients|homes)\b/i, "an unverified number about experience or customers"],
];
const errors = [];
const seen = new Set(migrated.flatMap((p) => [p.slug, p.title.toLowerCase()]));

for (const p of added) {
  const fail = (msg) => errors.push(`${p.slug ?? "(no slug)"}: ${msg}`);
  for (const k of ["slug", "title", "excerpt", "date", "modified", "html"]) {
    if (typeof p[k] !== "string" || !p[k]) fail(`missing ${k}`);
  }
  if (errors.length) continue;
  if (!/^[a-z0-9-]+$/.test(p.slug) || p.slug === "page") fail("invalid slug");
  if (seen.has(p.slug) || seen.has(p.title.toLowerCase())) fail("slug or title already used");
  seen.add(p.slug).add(p.title.toLowerCase());
  if (!/^\d{4}-\d\d-\d\d$/.test(p.date) || !/^\d{4}-\d\d-\d\d$/.test(p.modified)) fail("dates must be YYYY-MM-DD");
  if (p.year) fail("new posts must not have year/month/day");
  if (p.excerpt.length > 160) fail("excerpt is over 160 characters");
  for (const t of p.html.match(/<[^>]*>?/g) ?? []) if (!tags.test(t)) fail(`tag not allowed: ${t}`);
  for (const [re, what] of banned) if (re.test(`${p.title} ${p.excerpt} ${p.html}`)) fail(`contains ${what}`);
  if (!p.image?.src?.startsWith("/images/") || !existsSync(new URL(`../public${p.image.src}`, import.meta.url))) fail("image file not found");
  else if (!p.image.alt || !p.image.width || !p.image.height) fail("image needs alt, width and height");
}

if (errors.length) {
  console.error("Blog check failed:\n- " + errors.join("\n- "));
  process.exit(1);
}
console.log(`Blog check passed (${added.length} new, ${migrated.length} migrated).`);
