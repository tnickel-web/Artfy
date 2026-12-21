/**
 * Erzeugt aus den Originalfotos in src/assets/images optimierte Galerie-Varianten:
 *   - src/assets/gallery/thumb/<name>.webp  (Vorschaubilder, 800px breit)
 *   - src/assets/gallery/full/<name>.webp   (Lightbox, max. 2000px lange Kante)
 *   - src/assets/gallery/meta.json          (Bildmaße, gegen Layout-Sprünge)
 *
 * Aufruf:
 *   npm run gallery            alle Fotos neu erzeugen
 *   node scripts/generate-gallery.mjs --staged
 *                              nur gestagte (neue/geänderte) Fotos verarbeiten und
 *                              das Ergebnis mit stagen – läuft automatisch im
 *                              pre-commit-Hook (.husky/pre-commit)
 *
 * In beiden Fällen werden Varianten gelöschter Originalfotos entfernt.
 */
import { execFileSync } from "node:child_process";
import { mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import { join, parse } from "node:path";
import sharp from "sharp";

const SRC = "src/assets/images";
const OUT = "src/assets/gallery";
const META = join(OUT, "meta.json");
const IMAGE = /\.(jpe?g|png)$/i;

const staged = process.argv.includes("--staged");

const git = (...args) =>
  execFileSync("git", args, { encoding: "utf8" }).split("\0").filter(Boolean);

await mkdir(join(OUT, "thumb"), { recursive: true });
await mkdir(join(OUT, "full"), { recursive: true });

const sources = (await readdir(SRC)).filter((f) => IMAGE.test(f));
const sourceNames = new Set(sources.map((f) => parse(f).name));

// Im Hook nur gestagte Fotos verarbeiten, sonst alle
const toProcess = staged
  ? git(
      "diff",
      "--cached",
      "--name-only",
      "--diff-filter=ACMR",
      "-z",
      "--",
      SRC,
    )
      .map((path) => parse(path).base)
      .filter((f) => IMAGE.test(f) && sources.includes(f))
  : sources;

const meta = staged
  ? JSON.parse(await readFile(META, "utf8").catch(() => "{}"))
  : {};

for (const file of toProcess) {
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

// Varianten von gelöschten Originalfotos entfernen
let removed = 0;
for (const dir of ["thumb", "full"]) {
  for (const file of await readdir(join(OUT, dir))) {
    if (!sourceNames.has(parse(file).name)) {
      await rm(join(OUT, dir, file));
      removed++;
    }
  }
}
for (const name of Object.keys(meta)) {
  if (!sourceNames.has(name)) {
    delete meta[name];
  }
}

const sortedMeta = Object.fromEntries(
  Object.entries(meta).sort(([a], [b]) => a.localeCompare(b)),
);
await writeFile(META, JSON.stringify(sortedMeta, null, 2) + "\n");

if (staged) {
  execFileSync("git", ["add", "--all", "--", OUT]);
}

if (toProcess.length || removed || !staged) {
  console.log(
    `Galerie: ${toProcess.length} Bild(er) verarbeitet, ${removed} veraltete Variante(n) entfernt.`,
  );
}
