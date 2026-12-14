import { mkdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = process.cwd();
const images = path.join(root, "public", "images");

const conversions = [
  { src: "bg.png", dest: "bg.webp", quality: 82 },
  { src: "project4.png", dest: "project4.webp", quality: 82 },
  { src: "project1.png", dest: "project1.webp", width: 448, height: 378, quality: 82 },
  { src: "favicon.png", dest: "favicon-64x64.webp", width: 64, height: 64, quality: 88 },
  { src: "project3.png", dest: "project3.webp", quality: 82 },
  {
    src: "logos/Postgre.png",
    dest: "logos/Postgre.webp",
    width: 64,
    height: 66,
    quality: 85,
  },
  {
    src: "logos/docker.png",
    dest: "logos/docker.webp",
    width: 64,
    height: 64,
    quality: 85,
  },
  {
    src: "logos/mongodb.png",
    dest: "logos/mongodb.webp",
    width: 64,
    height: 64,
    quality: 85,
  },
  {
    src: "logos/react.png",
    dest: "logos/react.webp",
    width: 64,
    height: 64,
    quality: 85,
  },
  {
    src: "logos/node.png",
    dest: "logos/node.webp",
    width: 64,
    height: 64,
    quality: 85,
  },
  {
    src: "logos/three.png",
    dest: "logos/three.webp",
    width: 64,
    height: 64,
    quality: 85,
  },
  {
    src: "textures/mat1.png",
    dest: "textures/mat1.webp",
    width: 512,
    height: 512,
    quality: 88,
  },
];

const favicons = [
  { dest: "favicon-16x16.png", size: 16 },
  { dest: "favicon-32x32.png", size: 32 },
  { dest: "apple-touch-icon.png", size: 180 },
  { dest: "android-chrome-192x192.png", size: 192 },
  { dest: "android-chrome-512x512.png", size: 512 },
];

async function convert({ src, dest, width, height, quality }) {
  const input = path.join(images, src);
  const output = path.join(images, dest);
  let pipeline = sharp(input).webp({ quality, effort: 6 });
  if (width && height) {
    pipeline = pipeline.resize({ width, height, fit: "inside", withoutEnlargement: true });
  }
  await pipeline.toFile(output);
  console.log(`image  ${src} -> ${dest}`);
}

async function makeFavicons() {
  const source = path.join(images, "favicon.png");
  for (const { dest, size } of favicons) {
    await sharp(source)
      .resize(size, size, { fit: "cover" })
      .png({ compressionLevel: 9 })
      .toFile(path.join(root, "public", dest));
    console.log(`favicon ${dest} (${size}x${size})`);
  }
}

async function makeOgImage() {
  const source = path.join(images, "project4.png");
  await sharp(source)
    .resize(1200, 630, { fit: "cover", position: "centre" })
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(path.join(images, "og-image.jpg"));
  console.log("image  project4.png -> og-image.jpg (1200x630)");
}

await mkdir(path.join(root, "public"), { recursive: true });
for (const item of conversions) await convert(item);
await makeFavicons();
await makeOgImage();
console.log("done");
