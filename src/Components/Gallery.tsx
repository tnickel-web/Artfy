import React, { useCallback, useMemo, useState } from "react";
import { HiOutlineArrowsPointingOut } from "react-icons/hi2";
import Lightbox from "./Lightbox.tsx";
import type { Image } from "@/utils/image-data.ts";
import useReveal from "@/hooks/useReveal.ts";
import { ImageCategory, images } from "@/utils/image-data.ts";

interface CategoryGroup {
  category: ImageCategory;
  items: Image[];
}

interface LightboxState {
  category: ImageCategory;
  index: number;
}

/** So viele Bilder zeigt eine aufgeklappte Kategorie, bevor "Alle anzeigen" erscheint */
const INITIAL_VISIBLE = 8;

const Gallery = (): React.ReactElement => {
  const headingRef = useReveal<HTMLDivElement>();
  const listRef = useReveal<HTMLDivElement>();

  const groups: CategoryGroup[] = useMemo(
    () =>
      Object.values(ImageCategory).map((category) => ({
        category,
        items: images.filter((image) => image.category === category),
      })),
    [],
  );

  const [expanded, setExpanded] = useState<ImageCategory[]>([
    ImageCategory.Kids,
  ]);
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  const toggle = (category: ImageCategory): void =>
    setExpanded((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category],
    );

  const closeLightbox = useCallback(() => setLightbox(null), []);
  const navigateLightbox = useCallback(
    (index: number) =>
      setLightbox((current) => (current ? { ...current, index } : current)),
    [],
  );

  const activeGroup = lightbox
    ? groups.find((g) => g.category === lightbox.category)
    : undefined;

  return (
    <section
      id="galerie"
      aria-labelledby="gallery-title"
      className="bg-paper py-24 sm:py-32"
    >
      <div className="container-site">
        <div
          ref={headingRef}
          className="reveal flex flex-col justify-between gap-6 sm:flex-row sm:items-end"
        >
          <div>
            <p className="eyebrow">Arbeiten</p>
            <h2
              id="gallery-title"
              className="mt-5 text-5xl font-medium sm:text-7xl"
            >
              Galerie
            </h2>
          </div>
          <p className="text-sm font-semibold text-ink-muted">
            {images.length} Arbeiten · {groups.length} Bereiche
          </p>
        </div>

        <div ref={listRef} className="reveal mt-14 border-b border-ink/15">
          {groups.map((group, groupIndex) => (
            <CategoryPanel
              key={group.category}
              group={group}
              number={groupIndex + 1}
              isOpen={expanded.includes(group.category)}
              onToggle={() => toggle(group.category)}
              onOpenImage={(index) =>
                setLightbox({ category: group.category, index })
              }
            />
          ))}
        </div>
      </div>

      {lightbox && activeGroup && (
        <Lightbox
          items={activeGroup.items}
          index={lightbox.index}
          title={activeGroup.category}
          onClose={closeLightbox}
          onNavigate={navigateLightbox}
        />
      )}
    </section>
  );
};

const CategoryPanel = ({
  group,
  number,
  isOpen,
  onToggle,
  onOpenImage,
}: {
  group: CategoryGroup;
  number: number;
  isOpen: boolean;
  onToggle: () => void;
  onOpenImage: (index: number) => void;
}): React.ReactElement => {
  const panelId = `gallery-panel-${number}`;
  const buttonId = `gallery-button-${number}`;
  const previews = group.items.slice(0, 3);
  const [showAll, setShowAll] = useState(false);
  const hiddenCount = group.items.length - INITIAL_VISIBLE;
  const visibleItems =
    showAll || hiddenCount <= 0
      ? group.items
      : group.items.slice(0, INITIAL_VISIBLE);

  return (
    <div className="border-t border-ink/15">
      <h3 className="font-sans">
        <button
          id={buttonId}
          type="button"
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={onToggle}
          className="group flex w-full items-center gap-4 py-6 text-left sm:gap-8 sm:py-8"
        >
          <span
            aria-hidden="true"
            className="w-8 shrink-0 text-xs font-bold tabular-nums tracking-widest text-orange-deep"
          >
            {String(number).padStart(2, "0")}
          </span>

          <span className="min-w-0 flex-1">
            <span className="block font-display text-2xl font-medium leading-tight tracking-tight sm:text-4xl">
              {group.category}
            </span>
            {/* Trennt Titel und Anzahl im vorgelesenen Namen */}
            <span className="sr-only">, </span>
            <span className="mt-1 block text-sm text-ink-muted">
              {group.items.length}{" "}
              {group.items.length === 1 ? "Arbeit" : "Arbeiten"}
            </span>
          </span>

          {/* Vorschau-Stapel */}
          <span
            aria-hidden="true"
            className={`hidden -space-x-4 transition-all duration-500 md:flex ${
              isOpen ? "translate-x-4 opacity-0" : "opacity-100"
            }`}
          >
            {previews.map((image) => (
              <img
                key={image.thumb}
                src={image.thumb}
                alt=""
                width={64}
                height={64}
                loading="lazy"
                className="h-16 w-16 rounded-full border-[3px] border-paper object-cover shadow-md"
              />
            ))}
          </span>

          <span
            aria-hidden="true"
            className={`relative grid h-12 w-12 shrink-0 place-items-center rounded-full border transition duration-300 ${
              isOpen
                ? "border-ink bg-ink text-cream"
                : "border-ink/20 group-hover:border-ink group-hover:bg-orange"
            }`}
          >
            <span className="absolute h-0.5 w-4 rounded bg-current" />
            <span
              className={`absolute h-4 w-0.5 rounded bg-current transition-transform duration-300 ${
                isOpen ? "scale-y-0" : ""
              }`}
            />
          </span>
        </button>
      </h3>

      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        inert={!isOpen}
        className={`grid transition-[grid-template-rows,opacity] duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)] ${
          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="min-h-0 overflow-hidden">
          <ul className="columns-1 gap-4 pb-10 sm:columns-2 sm:gap-5 sm:pb-14 lg:columns-3 xl:columns-4">
            {visibleItems.map((image, index) => (
              <li key={image.thumb} className="mb-4 break-inside-avoid sm:mb-5">
                <button
                  type="button"
                  onClick={() => onOpenImage(index)}
                  aria-label={`Bild vergrößern: ${image.alt}`}
                  className="group/item relative block w-full overflow-hidden rounded-2xl bg-ink/5"
                >
                  <img
                    src={image.thumb}
                    alt={image.alt}
                    width={image.width}
                    height={image.height}
                    loading="lazy"
                    decoding="async"
                    className="h-auto w-full transition duration-700 ease-out group-hover/item:scale-[1.04]"
                  />
                  <span className="absolute bottom-3 right-3 grid h-9 w-9 place-items-center rounded-full bg-cream text-ink opacity-0 shadow-md transition duration-300 group-hover/item:opacity-100 group-focus-visible/item:opacity-100">
                    <HiOutlineArrowsPointingOut aria-hidden="true" />
                  </span>
                </button>
              </li>
            ))}
          </ul>
          {hiddenCount > 0 && (
            <div className="flex justify-center pb-12 sm:pb-16">
              <button
                type="button"
                onClick={() => setShowAll((v) => !v)}
                aria-expanded={showAll}
                className="btn border border-ink/20 text-ink"
              >
                {showAll
                  ? "Weniger anzeigen"
                  : `Alle ${group.items.length} Arbeiten anzeigen`}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Gallery;
