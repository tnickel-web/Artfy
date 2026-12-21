import meta from "@/assets/gallery/meta.json";

export enum ImageCategory {
  Kids = "Kinderzimmer & Kitas",
  SOS = "SOS-Kinderdorf",
  Other = "Freie Arbeiten & Urban Art",
  Business = "Geschäftsräume & Lagerhallen",
}

export interface Image {
  /** Vorschaubild für das Raster */
  thumb: string;
  /** Große Version für die Lightbox */
  src: string;
  width: number;
  height: number;
  category: ImageCategory;
  alt: string;
}

interface ImageEntry {
  /** Dateiname ohne Endung aus src/assets/images (Varianten via `npm run gallery`) */
  file: string;
  category: ImageCategory;
  alt: string;
}

const thumbs = import.meta.glob<string>("@/assets/gallery/thumb/*.webp", {
  eager: true,
  import: "default",
});
const fulls = import.meta.glob<string>("@/assets/gallery/full/*.webp", {
  eager: true,
  import: "default",
});

const pick = (all: Record<string, string>, file: string): string => {
  const key = Object.keys(all).find((k) => k.endsWith(`/${file}.webp`));
  if (!key) {
    throw new Error(
      `Galeriebild fehlt: ${file} – bitte npm run gallery ausführen`,
    );
  }
  return all[key];
};

const entries: ImageEntry[] = [
  // KIDS
  {
    file: "wiese",
    category: ImageCategory.Kids,
    alt: "Wandmalerei von Wiese mit Sonne und Schafen in Wolke",
  },
  {
    file: "schiff",
    category: ImageCategory.Kids,
    alt: "Wandmalerei von Schiff in Wolke",
  },
  {
    file: "crab",
    category: ImageCategory.Kids,
    alt: "Wandmalerei von Krabbe in Wolke",
  },

  {
    file: "schuppen",
    category: ImageCategory.Kids,
    alt: "Wandmalerei von Pflanzen & Himmel an Schuppenaußenwand",
  },
  {
    file: "rainbow2",
    category: ImageCategory.Kids,
    alt: "Wandmalerei von Regenbogen auf Schuppenwand",
  },
  {
    file: "rainbow3",
    category: ImageCategory.Kids,
    alt: "Wandmalerei von Regenbogen auf Schuppenwand",
  },
  {
    file: "rainbow",
    category: ImageCategory.Kids,
    alt: "Wandmalerei von Regenbogen über Tür",
  },
  {
    file: "notes",
    category: ImageCategory.Kids,
    alt: "Wandmalerei von Musiknoten auf Regenbogenwellen",
  },
  {
    file: "notes2",
    category: ImageCategory.Kids,
    alt: "Wandmalerei von Musiknoten auf Regenbogenwellen",
  },
  {
    file: "notes3",
    category: ImageCategory.Kids,
    alt: "Wandmalerei von Musiknoten auf Regenbogenwellen",
  },
  {
    file: "big-leaf",
    category: ImageCategory.Kids,
    alt: "Wandmalerei von großem Blatt",
  },
  {
    file: "big-leaf2",
    category: ImageCategory.Kids,
    alt: "Wandmalerei von großem Blatt",
  },
  {
    file: "big-leaf3",
    category: ImageCategory.Kids,
    alt: "Wandmalerei von großem Blatt",
  },
  {
    file: "big-leaf4",
    category: ImageCategory.Kids,
    alt: "Wandmalerei von großem Blatt",
  },
  {
    file: "big-leaf5",
    category: ImageCategory.Kids,
    alt: "Wandmalerei von großem Blatt",
  },
  {
    file: "gym",
    category: ImageCategory.Kids,
    alt: "Wandmalerei in Turnraum (SOS-Kinderdorf)",
  },
  {
    file: "space",
    category: ImageCategory.Kids,
    alt: "Wandmalerei von Weltraum",
  },
  {
    file: "unicorn",
    category: ImageCategory.Kids,
    alt: "Wandmalerei von Einhorn",
  },
  {
    file: "wald",
    category: ImageCategory.Kids,
    alt: "Wandmalerei von Wald",
  },
  {
    file: "whale2",
    category: ImageCategory.Kids,
    alt: "Wandmalerei von Wal",
  },
  {
    file: "kids_room",
    category: ImageCategory.Kids,
    alt: "Wandmalerei in Spielzimmer (SOS-Kinderdorf)",
  },
  {
    file: "feather",
    category: ImageCategory.Kids,
    alt: "Wandmalerei von Feder (SOS-Kinderdorf)",
  },
  {
    file: "rochen",
    category: ImageCategory.Kids,
    alt: "Wandmalerei von Rochen",
  },
  {
    file: "storch",
    category: ImageCategory.Kids,
    alt: "Wandmalerei von Storch",
  },
  // BUSINESS
  {
    file: "rochen",
    category: ImageCategory.Business,
    alt: "Wandmalerei von Rochen",
  },
  {
    file: "big-leaf",
    category: ImageCategory.Business,
    alt: "Wandmalerei von großem Blatt",
  },
  {
    file: "tabaklager",
    category: ImageCategory.Business,
    alt: "Wandmalerei in Tabaklager",
  },
  // SOS-Kinderdorf
  {
    file: "gym",
    category: ImageCategory.SOS,
    alt: "Wandmalerei in Turnraum (SOS-Kinderdorf)",
  },
  {
    file: "kids_room",
    category: ImageCategory.SOS,
    alt: "Wandmalerei in Spielzimmer (SOS-Kinderdorf)",
  },
  {
    file: "feather",
    category: ImageCategory.SOS,
    alt: "Wandmalerei von Feder (SOS-Kinderdorf)",
  },
  {
    file: "sos1",
    category: ImageCategory.SOS,
    alt: "Willkommensbereich Federn (SOS-Kinderdorf)",
  },
  {
    file: "sos2",
    category: ImageCategory.SOS,
    alt: "Flur Federn (SOS-Kinderdorf)",
  },
  {
    file: "sos3",
    category: ImageCategory.SOS,
    alt: "Tür Federn (SOS-Kinderdorf)",
  },
  {
    file: "sos4",
    category: ImageCategory.SOS,
    alt: "Essensbereich Federn (SOS-Kinderdorf)",
  },
  {
    file: "sos5",
    category: ImageCategory.SOS,
    alt: "Kreativraum Federn (SOS-Kinderdorf)",
  },
  {
    file: "sos6",
    category: ImageCategory.SOS,
    alt: "Tür Federn (SOS-Kinderdorf)",
  },
  {
    file: "sos7",
    category: ImageCategory.SOS,
    alt: "Sportraum Federn (SOS-Kinderdorf)",
  },
  {
    file: "sos8",
    category: ImageCategory.SOS,
    alt: "Flur Federn (SOS-Kinderdorf)",
  },
  // OTHER
  {
    file: "whale4",
    category: ImageCategory.Other,
    alt: "Wandmalerei von Wal",
  },
  {
    file: "whale5",
    category: ImageCategory.Other,
    alt: "Wandmalerei von Wal",
  },
  {
    file: "Pilz",
    category: ImageCategory.Other,
    alt: "Wandmalerei von lila Pilz & Gesicht",
  },
  {
    file: "Muschelkopf",
    category: ImageCategory.Other,
    alt: "Wandmalerei von Frau unter Wasser mit Muschel als Haar",
  },
  {
    file: "Fisch-blau",
    category: ImageCategory.Other,
    alt: "Wandmalerei von blauem Fisch",
  },
  {
    file: "Fisch-blau2",
    category: ImageCategory.Other,
    alt: "Wandmalerei von blauem Fisch",
  },
  {
    file: "Fisch-pink",
    category: ImageCategory.Other,
    alt: "Wandmalerei von pinkem Fisch",
  },
  {
    file: "Fisch-pink2",
    category: ImageCategory.Other,
    alt: "Wandmalerei von pinkem Fisch",
  },
  {
    file: "Kaefer",
    category: ImageCategory.Other,
    alt: "Wandmalerei von pinkem Fisch",
  },
  {
    file: "Kaefer2",
    category: ImageCategory.Other,
    alt: "Wandmalerei von pinkem Fisch",
  },
  {
    file: "underwater-woman",
    category: ImageCategory.Other,
    alt: "Wandmalerei von blonder Frau unter Wasser",
  },
  {
    file: "leaves",
    category: ImageCategory.Other,
    alt: "Wandmalerei von Blätter",
  },
  {
    file: "whale",
    category: ImageCategory.Other,
    alt: "Wandmalerei von Wal",
  },
  {
    file: "whale3",
    category: ImageCategory.Other,
    alt: "Wandmalerei von Wal 3",
  },
  {
    file: "octopus",
    category: ImageCategory.Other,
    alt: "Wandmalerei von Oktopus",
  },
  {
    file: "sunflower2",
    category: ImageCategory.Other,
    alt: "Wandmalerei von Sonnenblume 2",
  },
  {
    file: "muster",
    category: ImageCategory.Other,
    alt: "Wandmalerei (Musterfoto)",
  },
  {
    file: "squid",
    category: ImageCategory.Other,
    alt: "Wandmalerei von Tintenfisch",
  },
  {
    file: "house-wall",
    category: ImageCategory.Other,
    alt: "Wandmalerei von Gänseblümchen an Hauswand (Musterfoto)",
  },
  {
    file: "mermaid",
    category: ImageCategory.Other,
    alt: "Meerjungfrau",
  },
];

export const images: Image[] = entries.map(({ file, category, alt }) => ({
  thumb: pick(thumbs, file),
  src: pick(fulls, file),
  ...(meta as Record<string, { width: number; height: number }>)[file],
  category,
  alt,
}));
