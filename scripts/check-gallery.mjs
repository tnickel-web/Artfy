/**
 * Prüft, ob Galerie-Daten und generierte Bilder zusammenpassen (läuft in der CI):
 *   - jedes Originalfoto hat thumb-, full-Variante und einen meta.json-Eintrag
 *   - es gibt keine Varianten oder meta.json-Einträge ohne Originalfoto
 *   - jeder Eintrag in src/utils/image-data.ts verweist auf ein vorhandenes Foto
 *
 * Bei Fehlern: `npm run gallery` ausführen bzw. image-data.ts korrigieren.
 */
import { readdir, readFile } from "node:fs/promises";
import { join, parse } from "node:path";

const SRC = "src/assets/images";
const OUT = "src/assets/gallery";
const DATA = "src/utils/image-data.ts";

const names = async (dir, pattern) =>
  new Set(
    (await readdir(dir))
      .filter((f) => pattern.test(f))
      .map((f) => parse(f).name),
  );

const sources = await names(SRC, /\.(jpe?g|png)$/i);
const thumbs = await names(join(OUT, "thumb"), /\.webp$/i);
const fulls = await names(join(OUT, "full"), /\.webp$/i);
const meta = new Set(
  Object.keys(JSON.parse(await readFile(join(OUT, "meta.json"), "utf8"))),
);
const referenced = new Set(
  [...(await readFile(DATA, "utf8")).matchAll(/file:\s*"([^"]+)"/g)].map(
    (m) => m[1],
  ),
);

const errors = [];
for (const name of sources) {
  if (!thumbs.has(name)) {
    errors.push(`Vorschaubild fehlt: ${name}`);
  }
  if (!fulls.has(name)) {
    errors.push(`Lightbox-Bild fehlt: ${name}`);
  }
  if (!meta.has(name)) {
    errors.push(`meta.json-Eintrag fehlt: ${name}`);
  }
}
for (const [label, set] of [
  ["Vorschaubild", thumbs],
  ["Lightbox-Bild", fulls],
  ["meta.json-Eintrag", meta],
]) {
  for (const name of set) {
    if (!sources.has(name)) {
      errors.push(`${label} ohne Originalfoto: ${name}`);
    }
  }
}
for (const name of referenced) {
  if (!sources.has(name)) {
    errors.push(`image-data.ts verweist auf fehlendes Foto: ${name}`);
  }
}

const unused = [...sources].filter((name) => !referenced.has(name));
if (unused.length) {
  console.warn(
    `Hinweis: Fotos ohne Eintrag in image-data.ts (werden nicht angezeigt): ${unused.join(", ")}`,
  );
}

if (errors.length) {
  console.error(
    `Galerie-Prüfung fehlgeschlagen:\n  - ${errors.join("\n  - ")}`,
  );
  console.error(
    "Tipp: `npm run gallery` ausführen und das Ergebnis committen.",
  );
  process.exit(1);
}

console.log(
  `Galerie ok: ${sources.size} Fotos, ${referenced.size} in image-data.ts verwendet.`,
);
