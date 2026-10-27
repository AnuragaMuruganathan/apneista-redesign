// Mirrors the original Squarespace assets locally so the site no longer depends on the old CDN.
// Usage: node scripts/fetch-assets.mjs [--force]
import { readFile, writeFile, mkdir, access } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const map = JSON.parse(await readFile(path.join(root, "scripts/asset-map.json"), "utf8"));
const force = process.argv.includes("--force");

const exists = (p) => access(p).then(() => true, () => false);

async function download(url, dest, accept) {
  if (!force && (await exists(dest))) return "skip";
  const res = await fetch(url, { headers: { Accept: accept, "User-Agent": "apneista-asset-mirror" } });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  await mkdir(path.dirname(dest), { recursive: true });
  await writeFile(dest, Buffer.from(await res.arrayBuffer()));
  return "ok";
}

const jobs = [
  ...Object.entries(map.images).map(([name, [file, size]]) => ({
    url: `${map.base}${file}?format=${size}`,
    dest: path.join(root, "src/assets/images", name),
    // Ask for JPEG/PNG explicitly; the CDN otherwise serves WebP under a .jpg name.
    accept: "image/jpeg,image/png;q=0.9",
  })),
  ...Object.entries(map.video).map(([name, url]) => ({
    url,
    dest: path.join(root, "public/video", name),
    accept: "video/mp4",
  })),
];

let failed = 0;
for (let i = 0; i < jobs.length; i += 6) {
  const batch = jobs.slice(i, i + 6);
  const results = await Promise.allSettled(batch.map((j) => download(j.url, j.dest, j.accept)));
  results.forEach((r, k) => {
    const rel = path.relative(root, batch[k].dest);
    if (r.status === "fulfilled") console.log(`${r.value.padEnd(4)} ${rel}`);
    else {
      failed++;
      console.error(`FAIL ${rel}: ${r.reason.message}`);
    }
  });
}
if (failed) process.exitCode = 1;
