/**
 * Turns the team photos Connor supplied (assets/team/*.png, 400 x 400) into the WebP files the Who
 * We Are page serves: 320 x 320, twice the 160px they show at, so they stay sharp on 2x screens,
 * and within the 40 KB a photo budget (docs/site-stack.md section 12, W-0168). Run by hand with
 * `npm run images` after a photo changes; the WebP files are committed. sharp is dev only (W-0171).
 * Postcondition: every PNG in assets/team/ has a WebP beside it of 40 KB or less, or the script
 * exits with an error naming the file.
 */
import { readdir, stat } from "node:fs/promises";
import { join } from "node:path";

import sharp from "sharp";

const FOLDER = "assets/team";
const SIZE = 320;
const BUDGET_BYTES = 40 * 1024;

const photos = (await readdir(FOLDER)).filter((name) => name.endsWith(".png"));
for (const name of photos) {
  const output = join(FOLDER, name.replace(/\.png$/, ".webp"));
  await sharp(join(FOLDER, name))
    .resize(SIZE, SIZE, { fit: "cover" })
    .webp({ quality: 80 })
    .toFile(output);
  const { size } = await stat(output);
  if (size > BUDGET_BYTES) {
    console.error(`${output} is ${String(Math.round(size / 1024))} KB, over the 40 KB budget`);
    process.exitCode = 1;
  } else {
    console.log(`${output}: ${String(Math.round(size / 1024))} KB`);
  }
}
