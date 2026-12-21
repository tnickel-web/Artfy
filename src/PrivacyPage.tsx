import React from "react";
import { HiArrowLeft } from "react-icons/hi2";
import Footer from "@/Components/Footer.tsx";
import Logo from "@/Components/Logo.tsx";
import PrivacyPolicy from "@/Components/PrivacyPolicy.tsx";

/** Eigenständige Unterseite /datenschutz/ mit schlichter Kopfzeile. */
export default function PrivacyPage(): React.ReactElement {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-cream"
      >
        Zum Inhalt springen
      </a>
      <header className="border-b border-ink/10 bg-cream">
        <div className="container-site flex h-[4.5rem] items-center justify-between gap-6">
          <a
            href="/"
            aria-label="Tamyluga – zur Startseite"
            className="rounded-full"
          >
            <Logo />
          </a>
          <a
            href="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-ink-soft transition hover:text-ink"
          >
            <HiArrowLeft aria-hidden="true" />
            Zur Startseite
          </a>
        </div>
      </header>
      <main id="main">
        <PrivacyPolicy />
      </main>
      <Footer linkPrefix="/" />
    </>
  );
}
