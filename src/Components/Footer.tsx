import React from "react";
import Logo from "./Logo.tsx";
import { navItems } from "./SiteHeader.tsx";
import PersonalInformation from "@/utils/personal-information.ts";

const year = new Date().getFullYear();

/**
 * @param linkPrefix Präfix für die Abschnitts-Links, z. B. "/" auf Unterseiten,
 *   damit "#galerie" zu "/#galerie" (Startseite) wird.
 */
export default function Footer({
  linkPrefix = "",
}: {
  linkPrefix?: string;
}): React.ReactElement {
  return (
    <footer
      id="impressum"
      className="relative isolate overflow-hidden bg-ink text-cream"
    >
      <div
        aria-hidden="true"
        className="absolute -right-40 -top-40 -z-10 h-96 w-96 rounded-full bg-orange/15 blur-3xl"
      />

      <div className="container-site pb-10 pt-20">
        <div className="flex flex-col justify-between gap-10 border-b border-cream/10 pb-14 md:flex-row md:items-end">
          <div>
            <Logo inverted />
            <p className="mt-5 max-w-sm text-cream/60">
              Wandmalerei, Murals &amp; Fassadengestaltung von Tamy Luga.
            </p>
          </div>
          <nav aria-label="Footer-Navigation">
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={linkPrefix + item.href}
                    className="text-cream/70 transition hover:text-sun"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="/datenschutz/"
                  className="text-cream/70 transition hover:text-sun"
                >
                  Datenschutz
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-3">
          <FooterColumn title="Impressum">
            <Entry label="Name">Tamara Akova</Entry>
            <Entry label="Anschrift">
              Bremer Kunst Werke
              <br />
              Hastedter Osterdeich 250
              <br />
              28207 Bremen, Deutschland
            </Entry>
          </FooterColumn>

          <FooterColumn title="Kontakt">
            <Entry label="Telefon">
              <a
                href={`tel:${PersonalInformation.telefon.replace(/ /g, "")}`}
                className="transition hover:text-sun"
              >
                {PersonalInformation.telefon}
              </a>
            </Entry>
            <Entry label="E-Mail">
              <a
                href={`mailto:${PersonalInformation.email}`}
                className="transition hover:text-sun"
              >
                {PersonalInformation.email}
              </a>
            </Entry>
          </FooterColumn>

          <FooterColumn title="Weitere Informationen">
            <Entry label="Ust-idNr.">DE369127227</Entry>
            <Entry label="Handelsregister">Amtsgericht Bremen HRB 29465</Entry>
          </FooterColumn>
        </div>

        <div className="flex flex-col gap-3 border-t border-cream/10 pt-8 text-sm text-cream/50 sm:flex-row sm:justify-between">
          <p>&copy; {year} Tamara Akova. Alle Rechte vorbehalten.</p>
          <a href="/datenschutz/" className="transition hover:text-sun">
            Datenschutzerklärung
          </a>
        </div>
      </div>
    </footer>
  );
}

const FooterColumn = ({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}): React.ReactElement => (
  <div>
    <h2 className="font-display text-xl font-medium text-cream">{title}</h2>
    <dl className="mt-5 space-y-4">{children}</dl>
  </div>
);

const Entry = ({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}): React.ReactElement => (
  <div>
    <dt className="text-xs font-bold uppercase tracking-[0.18em] text-cream/60">
      {label}
    </dt>
    <dd className="mt-1 leading-relaxed text-cream/85">{children}</dd>
  </div>
);
