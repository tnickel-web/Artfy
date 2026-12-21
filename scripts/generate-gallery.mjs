/**
 * Erzeugt aus den Originalfotos in src/assets/images optimierte Galerie-Varianten:
 *   - src/assets/gallery/thumb/<name>.webp  (Vorschaubilder, 800px breit)
 *   - src/assets/gallery/full/<name>.webp   (Lightbox, max. 2000px lange Kante)
 *   - src/assets/gallery/meta.json          (Bildmaße, gegen Layout-Sprünge)
 *
 * Nach dem Hinzufügen neuer Fotos einfach `npm run gallery` ausführen.
 */
import { mkdir, readdir, writeFile } from "node:fs/promises";
import { join, parse } from "node:path";
import sharp from "sharp";

const SRC = "src/assets/images";
const OUT = "src/assets/gallery";

await mkdir(join(OUT, "thumb"), { recursive: true });
await mkdir(join(OUT, "full"), { recursive: true });

const files = (await readdir(SRC)).filter((f) => /\.(jpe?g|png)$/i.test(f));
const meta = {};

for (const file of files) {
  const { name } = parse(file);
  const input = sharp(join(SRC, file)).rotate();

  const thumb = await input
    .clone()
    .resize({ width: 800, withoutEnlargement: true })
    .webp({ quality: 72 })
    .toFile(join(OUT, "thumb", `${name}.webp`));

  await input
    .clone()
    .resize({
      width: 2000,
      height: 2000,
      fit: "inside",
      withoutEnlargement: true,
    })
    .webp({ quality: 80 })
    .toFile(join(OUT, "full", `${name}.webp`));

  meta[name] = { width: thumb.width, height: thumb.height };
  console.log(`✓ ${file}`);
}

await writeFile(join(OUT, "meta.json"), JSON.stringify(meta, null, 2) + "\n");
console.log(`${files.length} Bilder verarbeitet.`);
