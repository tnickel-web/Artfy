import React, { useEffect, useRef, useState } from "react";
import Logo from "./Logo.tsx";
import { useFocusTrap } from "@/hooks/useFocusTrap.ts";

export const navItems = [
  { href: "#ueber-mich", label: "Über mich" },
  { href: "#galerie", label: "Galerie" },
  { href: "#kontakt", label: "Termin vereinbaren" },
  { href: "#impressum", label: "Impressum" },
] as const;

const SiteHeader = (): React.ReactElement => {
  const [isOpen, setIsOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  useFocusTrap(headerRef, isOpen);
  const [isScrolled, setIsScrolled] = useState(() => window.scrollY > 24);

  useEffect(() => {
    const onScroll = (): void => setIsScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return (): void => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    if (!isOpen) {
      return;
    }
    const onKey = (e: KeyboardEvent): void => {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return (): void => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const close = (): void => setIsOpen(false);

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 z-50 transition-all duration-500 ${
        isScrolled || isOpen
          ? "border-b border-ink/10 bg-cream/85 shadow-[0_8px_30px_-20px_rgba(0,0,0,0.25)] backdrop-blur-lg"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="container-site flex h-[4.5rem] items-center justify-between gap-6">
        <a
          href="#top"
          onClick={close}
          aria-label="Tamyluga – zum Seitenanfang"
          className="rounded-full"
        >
          <Logo />
        </a>

        <nav aria-label="Hauptnavigation" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {navItems
              .filter((item) => item.href !== "#kontakt")
              .map((item) => (
                <li key={item.href}>
                  <NavLink {...item} />
                </li>
              ))}
            <li className="ml-3">
              <a href="#kontakt" className="btn-primary !py-2.5 !px-5">
                Termin vereinbaren
              </a>
            </li>
          </ul>
        </nav>

        <button
          type="button"
          onClick={() => setIsOpen((v) => !v)}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          aria-label={isOpen ? "Menü schließen" : "Menü öffnen"}
          className="relative grid h-11 w-11 place-items-center rounded-full border border-ink/15 bg-cream/80 md:hidden"
        >
          <span className="relative block h-3.5 w-5" aria-hidden="true">
            <span
              className={`absolute left-0 block h-0.5 w-5 rounded bg-ink transition duration-300 ${
                isOpen ? "top-1.5 rotate-45" : "top-0"
              }`}
            />
            <span
              className={`absolute left-0 top-1.5 block h-0.5 w-5 rounded bg-ink transition duration-300 ${
                isOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`absolute left-0 block h-0.5 w-5 rounded bg-ink transition duration-300 ${
                isOpen ? "top-1.5 -rotate-45" : "top-3"
              }`}
            />
          </span>
        </button>
      </div>

      {/* Mobiles Menü */}
      <div
        id="mobile-menu"
        inert={!isOpen}
        className={`grid overflow-hidden transition-[grid-template-rows] duration-500 ease-out md:hidden ${
          isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <nav aria-label="Mobile Navigation" className="min-h-0">
          <ul className="container-site flex h-[calc(100svh-4.5rem)] flex-col justify-center gap-2 pb-16">
            {navItems.map((item, i) => (
              <li
                key={item.href}
                className={`transition duration-500 ${
                  isOpen
                    ? "translate-y-0 opacity-100"
                    : "translate-y-4 opacity-0"
                }`}
                style={{
                  transitionDelay: isOpen ? `${120 + i * 60}ms` : "0ms",
                }}
              >
                <a
                  href={item.href}
                  onClick={close}
                  className="group flex items-baseline gap-4 border-b border-ink/10 py-4 font-display text-4xl"
                >
                  <span
                    aria-hidden="true"
                    className="font-sans text-xs font-bold tracking-widest text-orange-deep"
                  >
                    0{i + 1}
                  </span>
                  <span className="transition group-hover:translate-x-1">
                    {item.label}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
};

const NavLink = ({
  href,
  label,
}: {
  href: string;
  label: string;
}): React.ReactElement => (
  <a
    href={href}
    className="group relative rounded-full px-4 py-2 text-sm font-semibold text-ink-soft transition hover:text-ink"
  >
    {label}
    <span
      aria-hidden="true"
      className="absolute inset-x-4 bottom-1 h-0.5 origin-left scale-x-0 rounded-full bg-orange transition-transform duration-300 group-hover:scale-x-100"
    />
  </a>
);

export default SiteHeader;
