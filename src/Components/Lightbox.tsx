import React, { useCallback, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { HiXMark } from "react-icons/hi2";
import type { Image } from "@/utils/image-data.ts";
import { useFocusTrap } from "@/hooks/useFocusTrap.ts";

interface LightboxProps {
  items: Image[];
  index: number;
  title: string;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

const SWIPE_THRESHOLD = 50;

export default function Lightbox({
  items,
  index,
  title,
  onClose,
  onNavigate,
}: LightboxProps): React.ReactElement {
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  useFocusTrap(dialogRef, true);
  const touchStartXRef = useRef<number | null>(null);
  const image = items[index];
  const hasMultiple = items.length > 1;

  const prev = useCallback(
    () => onNavigate((index - 1 + items.length) % items.length),
    [index, items.length, onNavigate],
  );
  const next = useCallback(
    () => onNavigate((index + 1) % items.length),
    [index, items.length, onNavigate],
  );

  // Tastatur, Scroll-Sperre und Fokus-Verwaltung
  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    return (): void => {
      document.body.style.overflow = overflow;
      previouslyFocused?.focus?.();
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent): void => {
      if (e.key === "Escape") {
        onClose();
      }
      if (!hasMultiple) {
        return;
      }
      if (e.key === "ArrowLeft") {
        prev();
      }
      if (e.key === "ArrowRight") {
        next();
      }
    };
    window.addEventListener("keydown", onKey);
    return (): void => window.removeEventListener("keydown", onKey);
  }, [hasMultiple, next, onClose, prev]);

  // Nachbarbilder vorladen, damit das Blättern sofort reagiert
  useEffect(() => {
    if (!hasMultiple) {
      return;
    }
    [
      items[(index + 1) % items.length],
      items[(index - 1 + items.length) % items.length],
    ].forEach((neighbour) => {
      const img = new window.Image();
      img.src = neighbour.src;
    });
  }, [hasMultiple, index, items]);

  const onTouchStart = (e: React.TouchEvent): void => {
    touchStartXRef.current = e.touches[0].clientX;
  };

  const onTouchEnd = (e: React.TouchEvent): void => {
    if (touchStartXRef.current === null || !hasMultiple) {
      return;
    }
    const delta = e.changedTouches[0].clientX - touchStartXRef.current;
    if (delta > SWIPE_THRESHOLD) {
      prev();
    }
    if (delta < -SWIPE_THRESHOLD) {
      next();
    }
    touchStartXRef.current = null;
  };

  return createPortal(
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={`Vergrößerte Ansicht: ${image.alt}`}
      className="fixed inset-0 z-[80] flex animate-fade-in flex-col bg-ink/[0.97] text-cream backdrop-blur-sm"
      onClick={onClose}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      {/* Kopfzeile */}
      <div className="flex items-center justify-between gap-4 px-5 py-4 sm:px-8">
        <p className="text-sm">
          <span className="font-display text-lg">{title}</span>
          {/* Wird beim Blättern vorgelesen */}
          <span className="ml-3 tabular-nums text-cream/60" aria-live="polite">
            {index + 1} / {items.length}
          </span>
        </p>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Ansicht schließen"
          className="grid h-11 w-11 place-items-center rounded-full bg-cream/10 text-2xl"
        >
          <HiXMark aria-hidden="true" />
        </button>
      </div>

      {/* Bild */}
      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-24">
        <div
          key={image.src}
          className="flex max-h-full animate-fade-in flex-col items-center"
          onClick={(e) => e.stopPropagation()}
        >
          <img
            src={image.src}
            width={image.width}
            height={image.height}
            alt={"Vergrößerte Ansicht " + image.alt}
            className="h-auto max-h-[calc(100svh-9rem)] w-auto max-w-full rounded-lg bg-cover bg-center object-contain shadow-2xl"
            style={{ backgroundImage: `url(${image.thumb})` }}
          />
        </div>

        {hasMultiple && (
          <>
            <NavButton side="left" label="Vorheriges Bild" onClick={prev}>
              <FaChevronLeft aria-hidden="true" />
            </NavButton>
            <NavButton side="right" label="Nächstes Bild" onClick={next}>
              <FaChevronRight aria-hidden="true" />
            </NavButton>
          </>
        )}
      </div>

      {/* Mobile Steuerung (zusätzlich zu Wischgesten) */}
      <div className="flex shrink-0 justify-center gap-4 pb-6 pt-3 sm:pb-8 sm:pt-0">
        {hasMultiple && (
          <>
            <button
              type="button"
              aria-label="Vorheriges Bild"
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
              className="grid h-12 w-12 place-items-center rounded-full bg-cream/10 sm:hidden"
            >
              <FaChevronLeft aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="Nächstes Bild"
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              className="grid h-12 w-12 place-items-center rounded-full bg-cream/10 sm:hidden"
            >
              <FaChevronRight aria-hidden="true" />
            </button>
          </>
        )}
      </div>
    </div>,
    document.body,
  );
}

const NavButton = ({
  side,
  label,
  onClick,
  children,
}: {
  side: "left" | "right";
  label: string;
  onClick: () => void;
  children: React.ReactNode;
}): React.ReactElement => (
  <button
    type="button"
    aria-label={label}
    onClick={(e) => {
      e.stopPropagation();
      onClick();
    }}
    className={`absolute top-1/2 hidden h-14 w-14 -translate-y-1/2 place-items-center rounded-full bg-cream/10 text-lg sm:grid ${
      side === "left" ? "left-6" : "right-6"
    }`}
  >
    {children}
  </button>
);
