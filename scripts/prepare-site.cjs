const fs = require("node:fs/promises");
const path = require("node:path");
const { createHash } = require("node:crypto");
const sharp = require("sharp");
const { projects, generatives } = require("../model/data.js").default;
const { SITE_URL } = require("../model/site.mjs");

const output = "public/responsive";
const cover = "/assets/cover.jpg";
const generated = new Set();

async function writeSitemap() {
  const pages = [
    "/", "/about/", "/generative/",
    ...projects.map(({ id }) => `/projects/${encodeURIComponent(id)}/`),
  ];
  const urls = pages.map((page) => `  <url><loc>${new URL(page, SITE_URL)}</loc></url>`);
  await fs.writeFile("public/sitemap.xml", [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    "</urlset>",
    "",
  ].join("\n"));
}

// The export has no image server. Only generate variants for images shown
// inline, leaving full-resolution gallery art and its thumbnails untouched.
async function variants(src, widths, { portrait = false, quality = 86 } = {}) {
  const original = await fs.readFile("public" + src);
  const image = sharp(original);
  const { width, height, format } = await image.metadata();
  const limit = portrait ? Math.floor(height / 3) * 2 : width;
  const candidates = widths.filter((w) => w < limit);
  // Retina displays may need the full width. Keep the original if re-encoding
  // would cost more bytes, or if the original is already WebP.
  candidates.push(limit);
  const entries = await Promise.all(candidates.map(async (w) => {
    const fullSize = !portrait && w === width;
    if (fullSize && format === "webp") return `${src} ${width}w`;
    const data = await image.clone()
      .resize(w, portrait ? w * 1.5 : undefined, { position: "centre" })
      .webp({ quality })
      .toBuffer();
    if (!portrait && data.length >= original.length) {
      return fullSize ? `${src} ${width}w` : null;
    }
    const hash = createHash("sha256").update(data).digest("hex").slice(0, 12);
    const file = `${path.parse(src).name}-${w}-${hash}.webp`;
    await fs.writeFile(path.join(output, file), data);
    generated.add(file);
    return `/responsive/${file} ${w}w`;
  }));
  return entries.filter(Boolean).join(", ");
}

async function prepare() {
  await writeSitemap();
  await fs.mkdir(output, { recursive: true });
  const sets = {};
  sets[cover] = await variants(cover, [960, 1280, 1600, 1920, 2400], { quality: 82 });
  // A centred 2:3 crop retains the full height and discards only the parts
  // already outside the viewport on screens narrower than 2:3.
  sets.portrait = await variants(cover, [480, 720, 960], { portrait: true, quality: 82 });

  const projectImages = new Set();
  for (const project of projects) {
    projectImages.add(project.innerCover);
    if (project.homeCover) projectImages.add(project.homeCover.src);
    for (const media of project.medias) {
      if (media.type === "image") projectImages.add(media.url);
      if (media.poster) projectImages.add(media.poster);
    }
  }
  for (const src of projectImages) {
    sets[src] = await variants(src, [480, 640, 800, 1080, 1280, 1600]);
  }
  for (const item of Object.values(generatives)) {
    for (const image of item.triptych || [item]) {
      const src = `/assets/generative/${image.path}`;
      sets[src] = await variants(src, [180, 240, 320, 384, 512, 640], { quality: 89 });
    }
  }
  await fs.writeFile("model/image-sets.json", JSON.stringify(sets, null, 2) + "\n");
  // Don't ship obsolete sizes from previous local exports.
  for (const file of await fs.readdir(output)) {
    if (/-\d+-[a-f0-9]{12}\.webp$/.test(file) && !generated.has(file)) {
      await fs.unlink(path.join(output, file));
    }
  }
}

prepare().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
