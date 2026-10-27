// Resizes the mirrored originals (see fetch-assets.mjs) to the largest size each one is shown at,
// crops out burned-in text and watermarks, and writes WebP next to them. next.config.ts sets
// images.unoptimized, so these files are exactly what visitors download.
// Usage: node scripts/optimize-images.mjs [--clean]   (--clean deletes the .jpg/.png sources afterwards)
//
// The reel is encoded separately (ffmpeg):
//   ffmpeg -i blue-earth-src.mp4 -c:v libx264 -preset slow -crf 30 -pix_fmt yuv420p \
//     -c:a aac -b:a 64k -ac 1 -movflags +faststart public/video/blue-earth.mp4
import { rm, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dir = path.join(root, "src/assets/images");
const clean = process.argv.includes("--clean");

// Widths by slot: full screen 2000 · wide card 1600 · half screen 1400 · tile 900 · strip 600.
// crop:   fractions of the source { left, top, width, height }.
// square: crop to 1:1, keeping the "top" or the "center".
// mobile: also write <name>-m.webp, a centred 9:16 slice served to phones by <HeroImage>.
const jobs = [
  { src: "home/hero-descent.jpg", width: 2000, mobile: true },
  { src: "home/promo-frothlab.jpg", width: 2000, mobile: true, crop: { height: 0.86 } }, // drops the @thefrothlab watermark
  { src: "home/pillar-training.jpg", width: 2000, mobile: true },
  { src: "trips/liveaboard.jpg", width: 2000, mobile: true },
  { src: "training/shala.jpg", width: 1800, quality: 60, mobile: true, mobileWidth: 900 },
  { src: "trips/reef.jpg", width: 2000, mobile: true },
  { src: "events/deep-week.jpg", width: 2000 },
  { src: "misc/book.jpg", width: 1500 },

  { src: "trips/hero.jpg", width: 1600 },
  { src: "trips/liberty-b.jpg", width: 1600 },

  { src: "home/pillar-courses.jpg", width: 1400 },
  { src: "home/pillar-trips.jpg", width: 1400, crop: { height: 0.71 } }, // drops the @thefrothlab watermark
  { src: "training/group.jpg", width: 1400 },
  { src: "training/boat.jpg", width: 1400 },
  { src: "courses/classroom.jpg", width: 1400 },
  { src: "courses/masters.jpg", width: 1400 },
  { src: "misc/blog-safety.jpg", width: 1400 },
  { src: "place/amed-a.jpg", width: 1400 },
  { src: "trips/liberty-map.jpg", width: 1400 },

  { src: "home/pillar-events.jpg", width: 900 },
  { src: "home/event-beyond.jpg", width: 900 },
  { src: "events/sunset-dance.jpg", width: 900 },
  { src: "courses/instr-yoga.jpg", out: "events/breath-class.webp", width: 900, crop: { top: 0.26 } }, // below the text banner
  { src: "training/yoga-asana.jpg", width: 900 },
  { src: "training/yoga-pranayama.jpg", width: 900 },
  { src: "training/yoga-bandhas.jpg", width: 900 },
  { src: "training/yoga-meditation.jpg", width: 900 },
  { src: "trips/mantas.jpg", width: 900 },
  { src: "trips/raja-ampat.jpg", width: 900 },
  { src: "trips/baja.jpg", width: 900 },
  { src: "trips/sailboat.jpg", width: 900 },
  { src: "place/amed-b.jpg", width: 900 },

  // Instagram strip: clean frames only, cropped clear of story captions and letterbox bars.
  { src: "gallery/ig-05.jpg", width: 600, square: "center" },
  { src: "gallery/ig-03.jpg", width: 600, square: "center", crop: { top: 0.225, height: 0.54 } },
  { src: "gallery/ig-11.jpg", width: 600, square: "center" },
  { src: "gallery/ig-02.jpg", width: 600, square: "top" },
  { src: "gallery/ig-09.jpg", width: 600, square: "center" },
  { src: "gallery/ig-10.jpg", width: 600, square: "top" },
  { src: "gallery/ig-07.jpg", width: 600, square: "center" },
  { src: "gallery/ig-06.jpg", width: 600, square: "center", crop: { top: 0.23, height: 0.54 } },

  { src: "training/sheena.jpg", width: 240 },
  { src: "brand/mark-white.png", height: 120, quality: 90 },
];

async function encode(input, region, { width, height, quality = 72 }, dest) {
  const info = await sharp(input)
    .extract(region)
    .resize({ width, height, withoutEnlargement: true })
    .webp({ quality, effort: 6 })
    .toFile(dest);
  return info;
}

let before = 0;
let after = 0;
for (const job of jobs) {
  const file = path.join(dir, job.src);
  // Bake in EXIF orientation first so crops are measured on the image as seen.
  const { data, info } = await sharp(file).rotate().toBuffer({ resolveWithObject: true });
  before += (await stat(file)).size;

  const c = { left: 0, top: 0, ...job.crop };
  let region = {
    left: Math.round(info.width * c.left),
    top: Math.round(info.height * c.top),
    width: Math.round(info.width * (c.width ?? 1 - c.left)),
    height: Math.round(info.height * (c.height ?? 1 - c.top)),
  };
  if (job.square) {
    const side = Math.min(region.width, region.height);
    region = {
      left: region.left + Math.round((region.width - side) / 2),
      top: job.square === "top" ? region.top : region.top + Math.round((region.height - side) / 2),
      width: side,
      height: side,
    };
  }

  const dest = path.join(dir, job.out ?? job.src.replace(/\.(jpe?g|png)$/i, ".webp"));
  const out = await encode(data, region, job, dest);
  after += out.size;
  let line = `${path.relative(root, dest)}  ${out.width}x${out.height}  ${Math.round(out.size / 1024)}KB`;

  if (job.mobile) {
    const w = Math.min(region.width, Math.round((region.height * 9) / 16));
    const slice = { ...region, left: region.left + Math.round((region.width - w) / 2), width: w };
    const m = await encode(data, slice, { width: job.mobileWidth ?? 1080, quality: job.quality }, dest.replace(/\.webp$/, "-m.webp"));
    after += m.size;
    line += `  + mobile ${m.width}x${m.height} ${Math.round(m.size / 1024)}KB`;
  }
  console.log(line);
}
console.log(`\n${Math.round(before / 1024)}KB of sources → ${Math.round(after / 1024)}KB of WebP`);

if (clean) {
  await Promise.all([...new Set(jobs.map((j) => j.src))].map((src) => rm(path.join(dir, src), { force: true })));
  console.log("Removed the .jpg/.png sources.");
}
