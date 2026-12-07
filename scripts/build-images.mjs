import { mkdir, readdir, readFile } from "node:fs/promises";
import { join, parse } from "node:path";
import sharp from "sharp";

const images = join(process.cwd(), "public", "images");
const widths = JSON.parse(await readFile(new URL("../data/portfolio-image-widths.json", import.meta.url), "utf8"));
let generated = 0;

for (const directory of ["portfolio", "projects"]) {
  const sourceFolder = join(images, directory);
  const outputFolder = join(images, "optimized", directory);
  await mkdir(outputFolder, { recursive: true });

  for (const file of await readdir(sourceFolder, { withFileTypes: true })) {
    if (!file.isFile() || !/^[\w-]+\.png$/.test(file.name)) continue;

    const original = sharp(join(sourceFolder, file.name));
    for (const width of widths) {
      await original.clone().resize({ width, withoutEnlargement: true }).webp({ quality: 92 })
        .toFile(join(outputFolder, `${parse(file.name).name}-${width}.webp`));
      generated++;
    }
  }
}

console.log(`Prepared ${generated} responsive WebP images.`);
