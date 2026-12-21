import { useEffect, useRef } from "react";
import type { RefObject } from "react";

/**
 * Blendet ein Element sanft ein, sobald es in den sichtbaren Bereich scrollt.
 * Das Element braucht zusätzlich die CSS-Klasse `reveal`.
 */
export default function useReveal<
  T extends HTMLElement,
>(): RefObject<T | null> {
  const ref = useRef<T>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) {
      return;
    }

    if (!("IntersectionObserver" in window)) {
      element.classList.add("is-visible");
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.classList.add("is-visible");
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );

    observer.observe(element);
    return (): void => observer.disconnect();
  }, []);

  return ref;
}
