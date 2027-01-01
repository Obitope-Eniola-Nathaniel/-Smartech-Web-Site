// Builds web copies of the supplied images. Source files are only read, never changed.
// To swap in a new asset: change its `src` (and crop) below, then run `npm run images`.
import { mkdir, readFile, rm } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const out = "public/images";

/** crop = [left, top, width, height] in source pixels */
// Which of these may be published is recorded in content/assets.json. Sources are only on the owner's
// computer (they are not in git), under image/.
const register = JSON.parse(await readFile("content/assets.json", "utf8"));

/** crop = [left, top, width, height] in source pixels */
const recipes = {
  "hero/home": {},
  "services/installation": {},
  "lifestyle/equipment-room": {},
  "lifestyle/battery-room": { crop: [0, 250, 1180, 1000] },
  "categories/solar-panels": { crop: [880, 500, 560, 560] },
  "categories/inverters": { crop: [10, 0, 880, 880] },
  "categories/batteries": { crop: [20, 553, 780, 780] },
  "categories/solar-generators": { crop: [68, 270, 540, 595], padLeft: 55 },
  "categories/street-lights": { crop: [0, 300, 1536, 1536] },
  "categories/floodlights": { crop: [100, 0, 1180, 960] },
  "categories/electrical": { crop: [190, 505, 1170, 765], padY: 56 },
  // catalogue examples; crops remove supplier marketing text
  "items/sl-1": { crop: [0, 300, 1536, 1536] },
  "items/sl-2": { crop: [0, 200, 960, 1060] },
  "items/sl-3": {},
  "items/sl-4": {},
  "items/fl-1": {},
  "items/fl-2": {},
  "items/el-1": { crop: [0, 330, 1536, 1536] },
  "items/el-2": { crop: [0, 330, 1536, 1536] },
  "items/el-3": {},
  "items/el-4": { crop: [190, 150, 1190, 1620] },
  "items/el-5": { crop: [170, 150, 1210, 1440] },
  "items/el-6": { crop: [150, 340, 1250, 1450] },
  "items/el-7": { crop: [0, 100, 2048, 920] },
};

const roots = { approved: out, pending: "public/pending" };

for (const [to, { crop, padLeft, padY }] of Object.entries(recipes)) {
  const { status, source } = register[to];
  if (!roots[status]) throw new Error(`${to}: unknown status "${status}"`);
  // never leave a copy behind in the other folder when a status changes
  for (const root of Object.values(roots)) await rm(path.join(root, `${to}.webp`), { force: true });
  const file = path.join(roots[status], `${to}.webp`);
  await mkdir(path.dirname(file), { recursive: true });
  let img = sharp(path.join("image", source)).rotate();
  if (crop) img = img.extract({ left: crop[0], top: crop[1], width: crop[2], height: crop[3] });
  if (padLeft) img = img.extend({ left: padLeft, extendWith: "copy" });
  if (padY) img = img.extend({ top: padY, bottom: padY, extendWith: "copy" });
  const info = await img.resize({ width: to.startsWith("items/") ? 1200 : 2000, withoutEnlargement: true }).webp({ quality: 82 }).toFile(file);
  console.log(status.padEnd(8), file, `${info.width}x${info.height}`);
}

// The prepared logo: a reconstruction of the company mark, awaiting the owner's final approval.
const logo = await sharp("image/Glossy Solar Home Energy Logo.png").trim().png().toBuffer();
await mkdir(path.join(out, "brand"), { recursive: true });
await sharp(logo).resize({ width: 600 }).png().toFile(path.join(out, "brand/logo-mark.png"));
await sharp(logo).resize(96, 96, { fit: "contain", background: "#0000" }).png().toFile("src/app/icon.png");
// Link preview for WhatsApp and social sharing: JPEG, because not every app shows WebP.
await sharp({ create: { width: 1200, height: 630, channels: 3, background: "#ffffff" } })
  .composite([{ input: await sharp(logo).resize({ height: 480 }).png().toBuffer() }])
  .jpeg({ quality: 88 })
  .toFile(path.join(out, "brand/share.jpg"));
console.log("logo written");
