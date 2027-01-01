// Builds web copies of the supplied images. Source files are only read, never changed.
// To swap in a new asset: change its `src` (and crop) below, then run `npm run images`.
import { mkdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const out = "public/images";

/** crop = [left, top, width, height] in source pixels */
const images = [
  { to: "hero/home", src: "image/solarpanel2.jpg" }, // INTERIM: awaiting residential hero
  { to: "services/installation", src: "image/Solar Technician Installing Rooftop Panels.png" }, // AI illustration
  { to: "lifestyle/business", src: "image/solarpanel.jpg" },
  { to: "categories/solar-panels", src: "image/Solar Technician Installing Rooftop Panels.png", crop: [880, 500, 560, 560] },
  // AI-generated illustrations, not company installations
  { to: "categories/inverters", src: "image/Solar Battery Inverter Room.png", crop: [10, 0, 880, 880] },
  { to: "categories/batteries", src: "image/Industrial Battery Storage Installation.png", crop: [20, 553, 780, 780] },
  { to: "categories/solar-generators", src: "image/Aurora Power Echo Series Solar Inverters.png", crop: [68, 270, 540, 595], padLeft: 55 },
  { to: "categories/street-lights", src: "image/18.jpeg", crop: [0, 300, 1536, 1536] },
  { to: "categories/floodlights", src: "image/6.jpeg", crop: [100, 0, 1180, 960] },
  { to: "categories/electrical", src: "image/8.jpeg", crop: [190, 505, 1170, 765], padY: 56 },
];

for (const { to, src, crop, padLeft, padY } of images) {
  const file = path.join(out, `${to}.webp`);
  await mkdir(path.dirname(file), { recursive: true });
  let img = sharp(src).rotate();
  if (crop) img = img.extract({ left: crop[0], top: crop[1], width: crop[2], height: crop[3] });
  if (padLeft) img = img.extend({ left: padLeft, extendWith: "copy" });
  if (padY) img = img.extend({ top: padY, bottom: padY, extendWith: "copy" });
  const info = await img.resize({ width: 2000, withoutEnlargement: true }).webp({ quality: 82 }).toFile(file);
  console.log(file, `${info.width}x${info.height}`, `${Math.round(info.size / 1024)} KB`);
}

// The prepared logo: a reconstruction of the company mark, awaiting the owner's final approval.
const logo = await sharp("image/Glossy Solar Home Energy Logo.png").trim().png().toBuffer();
await mkdir(path.join(out, "brand"), { recursive: true });
await sharp(logo).resize({ width: 600 }).png().toFile(path.join(out, "brand/logo-mark.png"));
await sharp(logo).resize(96, 96, { fit: "contain", background: "#0000" }).png().toFile("src/app/icon.png");
console.log("logo written");
