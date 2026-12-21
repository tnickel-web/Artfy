import React, { useMemo, useState } from "react";
import { HiOutlineInformationCircle, HiXMark } from "react-icons/hi2";

type InfoBarProps = {
  message?: React.ReactNode;
  hideAfterDate?: string;
};

const InfoBar = ({
  message = (
    <>
      <strong>Info:</strong> Von <strong>Mai 2026 bis Februar 2027</strong>{" "}
      befinde ich mich im Ausland und bin in dieser Zeit per E-Mail für
      Entwürfe, Skizzen und Planungen erreichbar. Aufträge mit Ausführung können
      noch bis einschließlich April umgesetzt werden. Die Umsetzung neuer
      Projekte ist wieder ab <strong>März 2027</strong> möglich. Frühzeitige
      Anfragen sind jederzeit willkommen.
    </>
  ),
  hideAfterDate = "2027-03-01",
}: InfoBarProps): React.ReactElement | null => {
  const [isVisible, setIsVisible] = useState(true);
  const [isExpanded, setIsExpanded] = useState(false);
  const shouldHideByDate = useMemo(() => {
    const cutoff = new Date(`${hideAfterDate}T00:00:00`);
    return Number.isNaN(cutoff.getTime()) ? false : new Date() >= cutoff;
  }, [hideAfterDate]);

  if (!isVisible || shouldHideByDate) {
    return null;
  }

  return (
    <aside aria-label="Hinweis" className="relative z-[60] bg-ink text-cream">
      <div className="container-site flex items-start gap-3 py-3 pr-12 sm:items-center">
        <HiOutlineInformationCircle
          aria-hidden="true"
          className="mt-0.5 shrink-0 text-lg text-sun sm:mt-0"
        />
        <div className="min-w-0 flex-1">
          <p
            id="infobar-text"
            className={`text-[0.8125rem] leading-relaxed text-cream/85 [&_strong]:font-semibold [&_strong]:text-cream ${
              isExpanded ? "" : "line-clamp-2 lg:line-clamp-none"
            }`}
          >
            {message}
          </p>
          <button
            type="button"
            onClick={() => setIsExpanded((v) => !v)}
            aria-expanded={isExpanded}
            aria-controls="infobar-text"
            className="mt-1 text-xs font-semibold text-sun underline-offset-4 hover:underline lg:hidden"
          >
            {isExpanded ? "Weniger anzeigen" : "Weiterlesen"}
          </button>
        </div>
      </div>
      <button
        type="button"
        aria-label="Infobar schließen"
        onClick={() => setIsVisible(false)}
        className="absolute right-3 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full text-lg text-cream/60 transition hover:bg-cream/10 hover:text-cream sm:right-5"
      >
        <HiXMark aria-hidden="true" />
      </button>
    </aside>
  );
};

export default InfoBar;
