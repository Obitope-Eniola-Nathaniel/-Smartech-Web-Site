// The factory clip is not published until the owner approves it. public/videos/ is ignored by git,
// so the file never reaches the repository's web build. Poster: one frame taken at 1 second.
// To recreate locally, run from the project root with ffmpeg installed.
import { execFileSync } from "node:child_process";
import { mkdirSync } from "node:fs";

mkdirSync("public/videos", { recursive: true });
const src = "image/battery-image.mp4";
execFileSync("ffmpeg", ["-v", "error", "-y", "-i", src, "-c", "copy", "-movflags", "+faststart", "public/videos/factory.mp4"]);
execFileSync("ffmpeg", ["-v", "error", "-y", "-ss", "1", "-i", src, "-frames:v", "1", "-q:v", "4", "public/videos/factory-poster.jpg"]);
